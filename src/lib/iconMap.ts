export const ccIcons = import.meta.glob('../assets/weatherstar_4000_icon/Current Conditions/Spring 1992-2014 CC/*.gif', { eager: true, import: 'default' }) as Record<string, string>;
export const efIcons = import.meta.glob('../assets/weatherstar_4000_icon/Extended Forecast/1992-2014 EF/*.gif', { eager: true, import: 'default' }) as Record<string, string>;

function getBaseName(path: string) {
  const parts = path.split('/');
  const file = parts[parts.length - 1];
  return file.replace('.gif', '');
}

const ccMap: Record<string, string> = {};
for (const [path, url] of Object.entries(ccIcons)) {
  ccMap[getBaseName(path)] = url;
}

const efMap: Record<string, string> = {};
for (const [path, url] of Object.entries(efIcons)) {
  efMap[getBaseName(path)] = url;
}

export type GetIconUrlOptions = {
  /** When set for current conditions, selects day sky assets (e.g. Sunny vs Clear). */
  isDaytime?: boolean;
};

export function getIconUrl(
  condition: string,
  type: 'current' | 'extended',
  options?: GetIconUrlOptions,
): string | null {
  const map = type === 'current' ? ccMap : efMap;
  
  const lower = condition.toLowerCase();
  const daySky = type === 'current' && options?.isDaytime === true;
  
  if (lower.includes('thunder') || lower.includes('t-storm')) {
    if (lower.includes('snow')) return map['ThunderSnow'] || map['Heavy-Snow'] || null;
    if (type === 'extended') {
      if (lower.includes('isolated')) return map['Isolated-Tstorms'] || null;
      if (lower.includes('scattered')) return map['Scattered-Tstorms'] || null;
      return map['Thunderstorms'] || null;
    } else {
      return map['Thunderstorm'] || map['Thunder'] || null;
    }
  }
  
  if (lower.includes('snow')) {
    if (lower.includes('rain')) return map['Rain-Snow'] || map['Snow-to-Rain'] || null;
    if (lower.includes('freezing')) return map['Freezing-Rain-Snow'] || null;
    if (lower.includes('heavy')) return map['Heavy-Snow'] || null;
    if (lower.includes('light')) return map['Light-Snow'] || null;
    if (lower.includes('sleet')) return map['Snow-Sleet'] || null;
    if (lower.includes('blowing')) return map['Blowing-Snow'] || null;
    if (lower.includes('scattered') || lower.includes('showers')) return map['Scattered-Snow-Showers'] || map['Light-Snow'] || null;
    return map['Light-Snow'] || map['Heavy-Snow'] || null;
  }
  
  if (lower.includes('freezing') || lower.includes('ice') || lower.includes('icy')) {
    if (lower.includes('sleet')) return map['Freezing-Rain-Sleet'] || null;
    return map['Freezing-Rain'] || null;
  }
  
  if (lower.includes('sleet') || lower.includes('pellets')) {
    return map['Sleet'] || map['Snow-Sleet'] || null;
  }
  
  if (lower.includes('rain') || lower.includes('showers') || lower.includes('drizzle')) {
    if (lower.includes('scattered')) return map['Scattered-Showers'] || null;
    if (type === 'extended') return map['Rain'] || map['Showers'] || null;
    if (lower.includes('shower')) return map['Shower'] || map['Rain'] || null;
    return map['Rain'] || map['Shower'] || null;
  }
  
  if (lower.includes('fog')) return map['Fog'] || null;
  if (lower.includes('wind')) return map['Windy'] || map['Wind'] || null;
  
  if (lower.includes('cloud') || lower.includes('overcast')) {
    if (lower.includes('partly')) return map['Partly-Cloudy'] || null;
    if (lower.includes('mostly')) return map['Mostly-Cloudy'] || null;
    return map['Cloudy'] || null;
  }
  
  if (lower.includes('clear')) {
    if (daySky) {
      if (lower.includes('partly')) return map['Partly-Cloudy'] || null;
      if (lower.includes('mostly')) return map['Mostly-Cloudy'] || null;
      return map['Sunny'] || null;
    }
    if (lower.includes('partly')) return map['Partly-Clear'] || map['Partly-Cloudy'] || null;
    if (lower.includes('mostly')) return map['Mostly-Clear'] || map['Mostly-Cloudy'] || null;
    return map['Clear'] || null;
  }
  
  if (lower.includes('sun') || lower.includes('fair')) {
    if (lower.includes('partly')) return map['Partly-Cloudy'] || null;
    if (lower.includes('mostly')) return map['Sunny'] || map['Clear'] || null;
    return map['Sunny'] || map['Clear'] || null;
  }

  // Default fallback
  return map['Cloudy'] || map['Mostly-Cloudy'] || null;
}
