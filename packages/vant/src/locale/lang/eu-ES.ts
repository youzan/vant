export default {
  name: 'Izena',
  tel: 'Telefonoa',
  save: 'Gorde',
  clear: 'Garbitu',
  undo: 'Desegin',
  cancel: 'Utzi',
  confirm: 'Berretsi',
  delete: 'Ezabatu',
  loading: 'Kargatzen...',
  noCoupon: 'Ez dago kupoirik',
  nameEmpty: 'Idatzi izena',
  addContact: 'Gehitu kontaktua',
  telInvalid: 'Telefono-zenbaki baliogabea',
  vanCalendar: {
    end: 'Amaiera',
    start: 'Hasiera',
    title: 'Egutegia',
    weekdays: ['ig', 'al', 'ar', 'az', 'og', 'or', 'lr'],
    monthTitle: (year: number, month: number) => `${year}/${month}`,
    rangePrompt: (maxRange: number) =>
      `Gehienez ${maxRange} egun hauta ditzakezu`,
  },
  vanCascader: {
    select: 'Hautatu',
  },
  vanPagination: {
    prev: 'Aurrekoa',
    next: 'Hurrengoa',
  },
  vanPullRefresh: {
    pulling: 'Tira behera freskatzeko...',
    loosing: 'Askatu freskatzeko...',
  },
  vanSubmitBar: {
    label: 'Guztira:',
  },
  vanCoupon: {
    unlimited: 'Mugarik gabe',
    discount: (discount: number) => `%${100 - discount * 10} deskontua`,
    condition: (condition: number) => `Gutxieneko erosketa: ${condition}`,
  },
  vanCouponCell: {
    title: 'Kupoia',
    count: (count: number) =>
      count === 1 ? 'Kupoi 1 duzu' : `${count} kupoi dituzu`,
  },
  vanCouponList: {
    exchange: 'Trukatu',
    close: 'Itxi',
    enable: 'Erabilgarriak',
    disabled: 'Erabilezinak',
    placeholder: 'Kupoi-kodea',
  },
  vanAddressEdit: {
    area: 'Eskualdea',
    areaEmpty: 'Hautatu entrega-eskualdea',
    addressEmpty: 'Helbidea ezin da hutsik egon',
    addressDetail: 'Helbidea',
    defaultAddress: 'Ezarri helbide lehenetsi gisa',
  },
  vanAddressList: {
    add: 'Gehitu helbide berria',
  },
};
