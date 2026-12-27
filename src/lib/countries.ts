export const countries = [
  {
    "name": "Algeria",
    "currency": "Algerian Dinar",
    "code": "DZD",
    "flag": "🇩🇿",
    "focus": false,
    "x": 178.0,
    "y": 68.0
  },
  {
    "name": "Burkina Faso",
    "currency": "West African CFA Franc",
    "code": "XOF",
    "flag": "🇧🇫",
    "focus": false,
    "x": 146.0,
    "y": 162.0
  },
  {
    "name": "Cameroon",
    "currency": "Central African CFA Franc",
    "code": "XAF",
    "flag": "🇨🇲",
    "focus": false,
    "x": 228.0,
    "y": 203.0
  },
  {
    "name": "Cape Verde",
    "currency": "Cape Verdean Escudo",
    "code": "CVE",
    "flag": "🇨🇻",
    "focus": false,
    "x": 14.0,
    "y": 143.0
  },
  {
    "name": "Central African Republic",
    "currency": "Central African CFA Franc",
    "code": "XAF",
    "flag": "🇨🇫",
    "focus": false,
    "x": 281.0,
    "y": 199.0
  },
  {
    "name": "Chad",
    "currency": "Central African CFA Franc",
    "code": "XAF",
    "flag": "🇹🇩",
    "focus": false,
    "x": 269.0,
    "y": 149.0
  },
  {
    "name": "Eritrea",
    "currency": "Eritrean Nakfa",
    "code": "ERN",
    "flag": "🇪🇷",
    "focus": false,
    "x": 391.0,
    "y": 147.0
  },
  {
    "name": "Gambia",
    "currency": "Gambian Dalasi",
    "code": "GMD",
    "flag": "🇬🇲",
    "focus": false,
    "x": 56.0,
    "y": 158.0
  },
  {
    "name": "Mali",
    "currency": "West African CFA Franc",
    "code": "XOF",
    "flag": "🇲🇱",
    "focus": false,
    "x": 132.0,
    "y": 118.0
  },
  {
    "name": "Mauritania",
    "currency": "Mauritanian Ouguiya",
    "code": "MRU",
    "flag": "🇲🇷",
    "focus": false,
    "x": 92.0,
    "y": 113.0
  },
  {
    "name": "Niger",
    "currency": "West African CFA Franc",
    "code": "XOF",
    "flag": "🇳🇪",
    "focus": true,
    "x": 210.0,
    "y": 134.0
  },
  {
    "name": "Nigeria",
    "currency": "Nigerian Naira",
    "code": "NGN",
    "flag": "🇳🇬",
    "focus": true,
    "x": 204.0,
    "y": 184.0
  },
  {
    "name": "Senegal",
    "currency": "West African CFA Franc",
    "code": "XOF",
    "flag": "🇸🇳",
    "focus": false,
    "x": 70.0,
    "y": 149.0
  },
  {
    "name": "South Sudan",
    "currency": "South Sudanese Pound",
    "code": "SSP",
    "flag": "🇸🇸",
    "focus": false,
    "x": 337.0,
    "y": 197.0
  },
  {
    "name": "Sudan",
    "currency": "Sudanese Pound",
    "code": "SDG",
    "flag": "🇸🇩",
    "focus": false,
    "x": 339.0,
    "y": 147.0
  }
] as const;
export function filterCountries(query: string) { const q=query.trim().toLowerCase(); return countries.filter(c => `${c.name} ${c.currency} ${c.code}`.toLowerCase().includes(q)); }
