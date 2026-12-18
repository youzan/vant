export default {
  name: '이름',
  tel: '전화번호',
  save: '저장',
  clear: '지우기',
  undo: '실행 취소',
  cancel: '취소',
  confirm: '확인',
  delete: '삭제',
  loading: '로딩 중...',
  noCoupon: '쿠폰 없음',
  nameEmpty: '이름을 입력해 주세요',
  addContact: '새 연락처 추가',
  telInvalid: '올바른 전화번호를 입력해 주세요',
  vanCalendar: {
    end: '끝',
    start: '시작',
    title: '날짜 선택',
    weekdays: ['일', '월', '화', '수', '목', '금', '토'],
    monthTitle: (year: number, month: number) => `${year}년 ${month}월`,
    rangePrompt: (maxRange: number) =>
      `최대 ${maxRange}일까지 선택할 수 있습니다`,
  },
  vanCascader: {
    select: '선택해 주세요',
  },
  vanPagination: {
    prev: '이전',
    next: '다음',
  },
  vanPullRefresh: {
    pulling: '당겨서 새로고침...',
    loosing: '놓으면 새로고침...',
  },
  vanSubmitBar: {
    label: '합계:',
  },
  vanCoupon: {
    unlimited: '조건 없음',
    discount: (discount: number) => `${Math.round(100 - discount * 10)}% 할인`,
    condition: (condition: number) => `최소 ${condition}`,
  },
  vanCouponCell: {
    title: '쿠폰',
    count: (count: number) => `${count} 개의 쿠폰이 있습니다`,
  },
  vanCouponList: {
    exchange: '교환',
    close: '사용 안 함',
    enable: '사용 가능',
    disabled: '사용 불가',
    placeholder: '쿠폰 코드',
  },
  vanAddressEdit: {
    area: '지역',
    areaEmpty: '지역을 선택해 주세요',
    addressEmpty: '상세 주소를 입력해 주세요',
    addressDetail: '상세 주소',
    defaultAddress: '기본 주소로 설정',
  },
  vanAddressList: {
    add: '새 주소 추가',
  },
};
