export type SourceCard = {
  label: string;
  title: string;
  detail: string;
};

export const MANGO_SOURCES: readonly SourceCard[] = [
  {
    label: 'AUCTION',
    title: '경매 정보',
    detail: '출품 일정과 차량별 경매 조건',
  },
  {
    label: 'INSPECTION',
    title: '차량 진단',
    detail: '외관·실내·주요 부품의 점검 결과',
  },
  {
    label: 'SHIPPING',
    title: '수출 진행',
    detail: '구매 이후 선적까지의 진행 상태',
  },
];
