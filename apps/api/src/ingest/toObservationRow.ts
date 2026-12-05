type HydrometricProperties = {
    STATION_NUMBER: string;
    DATETIME: string;
    DATETIME_LST: string;
    LEVEL: number|null;
    DISCHARGE: number|null;
    LEVEL_SYMBOL_EN: string | null;
    DISCHARGE_SYMBOL_EN: string | null;
}

type ObservationRow = {
      station_number: string;
      observed_at: string;
      datetime_lst: string;
      level: number|null;
      discharge: number|null;
      level_symbol: string | null;
      discharge_symbol: string | null;
}

export const toObservationRow = (properties: HydrometricProperties): ObservationRow => { 
    return {
        station_number: properties.STATION_NUMBER,
        observed_at: properties.DATETIME,
        datetime_lst: properties.DATETIME_LST,
        level: properties.LEVEL,
        discharge: properties.DISCHARGE,
        level_symbol: properties.LEVEL_SYMBOL_EN,
        discharge_symbol: properties.DISCHARGE_SYMBOL_EN,
    }
}