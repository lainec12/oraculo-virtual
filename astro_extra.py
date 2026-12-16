"""Astronomical calculations for the extra tools. No birth data is stored here."""
import calendar
import datetime as dt
import math
from functools import lru_cache

UTC = dt.timezone.utc
PLANETS = {'Sol': 0, 'Lua': 1, 'Mercúrio': 2, 'Vênus': 3, 'Marte': 4,
           'Júpiter': 5, 'Saturno': 6, 'Urano': 7, 'Netuno': 8, 'Plutão': 9}

def parse_utc(value):
    value = dt.datetime.fromisoformat(str(value).replace('Z', '+00:00'))
    if value.tzinfo is None:
        raise ValueError('Informe o horário com fuso.')
    value = value.astimezone(UTC)
    if not 1900 <= value.year <= 2100:
        raise ValueError('Informe uma data de 1900 a 2100.')
    return value

def jd_of(swe, instant):
    return swe.julday(instant.year, instant.month, instant.day,
                      instant.hour + instant.minute / 60 + instant.second / 3600 + instant.microsecond / 3.6e9)

def utc_of(jd):
    return (dt.datetime(1970, 1, 1, tzinfo=UTC) + dt.timedelta(days=jd - 2440587.5)).isoformat()

def coord(d):
    lat, lon = float(d['lat']), float(d['lon'])
    if not (math.isfinite(lat) and math.isfinite(lon) and -66 < lat < 66 and -180 <= lon <= 180):
        raise ValueError('Latitude deve ficar entre -66 e 66 e longitude entre -180 e 180.')
    return lat, lon

def positions(swe, jd):
    return {name: swe.calc_ut(jd, num, swe.FLG_MOSEPH | swe.FLG_SPEED)[0] for name, num in PLANETS.items()}

def snapshot(swe, jd, loc=None):
    raw = positions(swe, jd)
    result = {'utc': utc_of(jd), 'planets': {n: round(v[0], 5) for n,v in raw.items()},
              'speeds': {n: round(v[3], 6) for n,v in raw.items()},
              'phase': (raw['Lua'][0] - raw['Sol'][0]) % 360}
    if loc:
        houses, axes = swe.houses(jd, *loc, b'P')
        result.update(houses=houses, asc=axes[0], mc=axes[1])
    return result

def delta(a, b):
    return (a - b + 180) % 360 - 180

def bisect(f, a, b):
    fa, fb = f(a), f(b)
    if fa == 0: return a
    if fb == 0: return b
    if fa * fb > 0: raise ValueError('Evento fora do intervalo calculado.')
    for _ in range(34):
        mid = (a+b)/2
        fm = f(mid)
        if fa * fm <= 0: b = mid
        else: a, fa = mid, fm
    return (a+b)/2

def solar(swe, d):
    born = parse_utc(d['birth'])
    year = int(d['year'])
    if not max(1900,born.year) <= year <= 2100:
        raise ValueError('Escolha um ano entre o nascimento e 2100.')
    target = positions(swe, jd_of(swe, born))['Sol'][0]
    day = min(born.day, calendar.monthrange(year, born.month)[1])
    guess = jd_of(swe, born.replace(year=year, day=day))
    f = lambda jd: delta(swe.calc_ut(jd, swe.SUN, swe.FLG_MOSEPH)[0][0], target)
    t = bisect(f, guess-4, guess+4)
    result=snapshot(swe, t, coord(d))
    result['natalSun']=round(target, 6)
    return result

def month_events(swe, d):
    return cached_month(swe, int(d['year']), int(d['month']))

@lru_cache(maxsize=24)
def cached_month(swe, year, month):
    if not 1900 <= year <= 2100 or not 1 <= month <= 12:
        raise ValueError('Mês ou ano inválido.')
    start = jd_of(swe,dt.datetime(year,month,1,tzinfo=UTC))
    total = calendar.monthrange(year,month)[1]
    end = start+total
    days = []
    for day in range(total):
        s=snapshot(swe,start+day+0.5)
        days.append({'date':f'{year:04d}-{month:02d}-{day+1:02d}','phase':s['phase'],'moon':s['planets']['Lua'],
                     'retrograde':[n for n,v in s['speeds'].items() if n not in ('Sol','Lua') and v < 0]})
    events=[]
    def phase(t):
        return (swe.calc_ut(t,swe.MOON,swe.FLG_MOSEPH)[0][0]-swe.calc_ut(t,swe.SUN,swe.FLG_MOSEPH)[0][0])%360
    for target, label in [(0,'Lua nova'),(90,'Quarto crescente'),(180,'Lua cheia'),(270,'Quarto minguante')]:
        f=lambda t:delta(phase(t),target)
        a=start; fa=f(a)
        while a < end:
            b=min(a+.25,end); fb=f(b)
            if fa <= 0 <= fb and fb-fa<180 and (fa!=0 or a==start):
                root=bisect(f,a,b)
                if root<end:events.append({'type':'lua','name':label,'utc':utc_of(root)})
            a,fa=b,fb
    for name,num in PLANETS.items():
        if name in ('Sol','Lua'): continue
        f=lambda t:swe.calc_ut(t,num,swe.FLG_MOSEPH|swe.FLG_SPEED)[0][3]
        a=start;fa=f(a)
        while a<end:
            b=min(a+1,end);fb=f(b)
            if fa*fb<0 or (fa==0 and a==start):
                root=bisect(f,a,b)
                if root<end:events.append({'type':'retrogrado','name':name+(' inicia movimento retrógrado' if fb<0 else ' retoma movimento direto'),'utc':utc_of(root)})
            a,fa=b,fb
    for name, find in [('Eclipse solar',swe.sol_eclipse_when_glob),('Eclipse lunar',swe.lun_eclipse_when)]:
        # Global eclipse maximum, not a local visibility forecast.
        try:
            flag, times=find(start,swe.FLG_MOSEPH,0)
        except Exception:
            flag,times=find(start)
        if flag and start<=times[0]<end:
            kind='total' if flag & swe.ECL_TOTAL else 'anular' if flag & swe.ECL_ANNULAR else 'parcial' if flag & swe.ECL_PARTIAL else 'penumbral' if flag & swe.ECL_PENUMBRAL else 'global'
            events.append({'type':'eclipse','name':name+' '+kind+' (máximo global)','utc':utc_of(times[0])})
    return {'year':year,'month':month,'days':days,'events':sorted(events,key=lambda x:x['utc'])}

def handle(path,d):
    import swisseph as swe
    if path=='/api/solar-return':return solar(swe,d)
    if path=='/api/astro-calendar':return month_events(swe,d)
    if path=='/api/astro-period':
        start=parse_utc(d['start']);days=int(d.get('days',1))
        if not 1<=days<=31:raise ValueError('Período deve ter de 1 a 31 dias.')
        jd=jd_of(swe,start)
        return {'points':[snapshot(swe,jd+i) for i in sorted(set([0,(days-1)/2,days-1]))]}
    raise ValueError('Ferramenta desconhecida.')
