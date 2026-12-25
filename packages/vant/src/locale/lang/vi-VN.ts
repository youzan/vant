export default {
  name: 'Tên',
  tel: 'Điện thoại',
  save: 'Lưu',
  clear: 'Xóa',
  undo: 'Hoàn tác',
  cancel: 'Hủy bỏ',
  confirm: 'Xác nhận',
  delete: 'Xóa',
  loading: 'Đang tải...',
  noCoupon: 'Không có phiếu giảm giá',
  nameEmpty: 'Vui lòng nhập tên',
  addContact: 'Thêm liên hệ',
  telInvalid: 'Số điện thoại không đúng định dạng',
  vanCalendar: {
    end: 'Kết thúc',
    start: 'Bắt đầu',
    title: 'Lịch',
    weekdays: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
    monthTitle: (year: number, month: number) => `Tháng ${month}/${year}`,
    rangePrompt: (maxRange: number) => `Chọn không quá ${maxRange} ngày`,
  },
  vanCascader: {
    select: 'Chọn',
  },
  vanPagination: {
    prev: 'Trước',
    next: 'Sau',
  },
  vanPullRefresh: {
    pulling: 'Kéo để làm mới...',
    loosing: 'Thả để làm mới...',
  },
  vanSubmitBar: {
    label: 'Tổng:',
  },
  vanCoupon: {
    unlimited: 'Không giới hạn',
    discount: (discount: number) => `Chiết khấu ${discount * 10}%`,
    condition: (condition: number) => `Ít nhất ${condition}`,
  },
  vanCouponCell: {
    title: 'Phiếu giảm giá',
    count: (count: number) => `Bạn có ${count} phiếu giảm giá`,
  },
  vanCouponList: {
    exchange: 'Áp dụng',
    close: 'Đóng',
    enable: 'Khả dụng',
    disabled: 'Không khả dụng',
    placeholder: 'Mã phiếu giảm giá',
  },
  vanAddressEdit: {
    area: 'Khu vực',
    areaEmpty: 'Vui lòng chọn khu vực nhận hàng',
    addressEmpty: 'Địa chỉ không được để trống',
    addressDetail: 'Địa chỉ',
    defaultAddress: 'Đặt làm địa chỉ mặc định',
  },
  vanAddressList: {
    add: 'Thêm địa chỉ mới',
  },
};
