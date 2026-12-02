// src/waterqDB.ts

export interface TonerItem {
  code?: string;
  role: string;
  type: 'solid' | 'metallic' | 'pearl' | 'binder' | 'candy';
  face: string;
  flop: string;
  desc: string;
  details?: [string, string][];
}

export const shortcuts: Record<string, string> = {};

export const PEARL_LEVELS: {
  level: number;
  name: string;
  size: string;
  desc: string;
  faceFlop: string;
  usage: string;
  mix: string;
  warning: string;
  codes: string[];
}[] = [];

export const WATERQ_DB: Record<string, TonerItem> = {
  'WQ 101': {
    code: 'WQ 101',
    role: '화이트 (White) - 샘플',
    type: 'solid',
    face: '#ffffff',
    flop: '#f1f5f9',
    desc: '워터큐 기본 화이트 조색제 (상세 데이터 업데이트 예정)',
    details: [
      ['🎨 기본 특성', '노루페인트 워터큐(Water-Q) 표준 솔리드 화이트 조색제입니다.'],
      ['📌 업데이트 안내', '현장 조색 데이터 및 상세 스펙이 순차적으로 업데이트될 예정입니다.']
    ]
  },
  'WQ 201': {
    code: 'WQ 201',
    role: '딥 블랙 (Deep Black) - 샘플',
    type: 'solid',
    face: '#0f172a',
    flop: '#020617',
    desc: '워터큐 고농도 블랙 조색제 (상세 데이터 업데이트 예정)',
    details: [
      ['🎨 기본 특성', '노루페인트 워터큐(Water-Q) 고농도 솔리드 블랙 조색제입니다.'],
      ['📌 업데이트 안내', '현장 조색 데이터 및 상세 스펙이 순차적으로 업데이트될 예정입니다.']
    ]
  },
  'WQ 501': {
    code: 'WQ 501',
    role: '파인 알루미늄 (Fine Silver) - 샘플',
    type: 'metallic',
    face: '#cbd5e1',
    flop: '#64748b',
    desc: '워터큐 입자 고운 메탈릭 실버 (상세 데이터 업데이트 예정)',
    details: [
      ['🎨 기본 특성', '노루페인트 워터큐(Water-Q) 미세 입자 메탈릭 실버 조색제입니다.'],
      ['📌 업데이트 안내', '현장 조색 데이터 및 상세 스펙이 순차적으로 업데이트될 예정입니다.']
    ]
  }
};

export const WATERQ_OEM_COLORS: { code: string; name: string }[] = [];
