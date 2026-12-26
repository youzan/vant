export default {
  name: 'Ad',
  tel: 'Telefon',
  save: 'Yadda saxla',
  clear: 'Təmizlə',
  undo: 'Geri al',
  cancel: 'Ləğv et',
  confirm: 'Təsdiq et',
  delete: 'Sil',
  loading: 'Yüklənir...',
  noCoupon: 'Kupon yoxdur',
  nameEmpty: 'Zəhmət olmasa adı daxil edin',
  addContact: 'Kontakt əlavə et',
  telInvalid: 'Telefon nömrəsi yanlışdır',
  vanCalendar: {
    end: 'Son',
    start: 'Başlanğıc',
    title: 'Təqvim',
    weekdays: ['B.', 'B.E.', 'Ç.A.', 'Ç.', 'C.A.', 'C.', 'Ş.'],
    monthTitle: (year: number, month: number) => {
      const monthNames = [
        'Yanvar',
        'Fevral',
        'Mart',
        'Aprel',
        'May',
        'İyun',
        'İyul',
        'Avqust',
        'Sentyabr',
        'Oktyabr',
        'Noyabr',
        'Dekabr',
      ];

      return `${monthNames[month - 1]} ${year}`;
    },
    rangePrompt: (maxRange: number) => `Ən çoxu ${maxRange} gün seçin`,
  },
  vanCascader: {
    select: 'Seçin',
  },
  vanPagination: {
    prev: 'Əvvəlki',
    next: 'Növbəti',
  },
  vanPullRefresh: {
    pulling: 'Yeniləmək üçün çəkin...',
    loosing: 'Yeniləmək üçün buraxın...',
  },
  vanSubmitBar: {
    label: 'Cəmi:',
  },
  vanCoupon: {
    unlimited: 'Məhdudiyyətsiz',
    discount: (discount: number) => `${discount * 10}% endirim`,
    condition: (condition: number) => `Ən azı ${condition}`,
  },
  vanCouponCell: {
    title: 'Kupon',
    count: (count: number) => `${count} kuponunuz var`,
  },
  vanCouponList: {
    exchange: 'Dəyişdir',
    close: 'Bağla',
    enable: 'Mövcud',
    disabled: 'Mövcud deyil',
    placeholder: 'Kupon kodu',
  },
  vanAddressEdit: {
    area: 'Ərazi',
    areaEmpty: 'Zəhmət olmasa çatdırılma ərazisini seçin',
    addressEmpty: 'Ünvan boş ola bilməz',
    addressDetail: 'Ünvan',
    defaultAddress: 'Əsas ünvan kimi təyin et',
  },
  vanAddressList: {
    add: 'Yeni ünvan əlavə et',
  },
};
