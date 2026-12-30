export default {
  name: 'Nome',
  tel: 'Fone',
  save: 'Salvar',
  clear: 'Limpar',
  undo: 'Desfazer',
  cancel: 'Cancelar',
  confirm: 'Confirmar',
  delete: 'Excluir',
  loading: 'Carregando...',
  noCoupon: 'Nenhum cupom',
  nameEmpty: 'Por favor, preencha o nome',
  addContact: 'Adicionar novo contato',
  telInvalid: 'Telefone em formato inválido',
  vanCalendar: {
    end: 'Fim',
    start: 'Início',
    title: 'Calendário',
    weekdays: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
    monthTitle: (year: number, month: number) => `${month}/${year}`,
    rangePrompt: (maxRange: number) => `Escolha no máximo ${maxRange} dias`,
  },
  vanCascader: {
    select: 'Selecione',
  },
  vanPagination: {
    prev: 'Anterior',
    next: 'Próximo',
  },
  vanPullRefresh: {
    pulling: 'Puxe para atualizar...',
    loosing: 'Solte para atualizar...',
  },
  vanSubmitBar: {
    label: 'Total:',
  },
  vanCoupon: {
    unlimited: 'Sem valor mínimo',
    discount: (discount: number) =>
      `${Math.round(100 - discount * 10)}% de desconto`,
    condition: (condition: number) => `Pelo menos ${condition}`,
  },
  vanCouponCell: {
    title: 'Cupom',
    count: (count: number) =>
      `Você possui ${count} ${count === 1 ? 'cupom' : 'cupons'}`,
  },
  vanCouponList: {
    exchange: 'Usar',
    close: 'Não usar cupom',
    enable: 'Disponível',
    disabled: 'Indisponível',
    placeholder: 'Código do cupom',
  },
  vanAddressEdit: {
    area: 'Área',
    areaEmpty: 'Por favor, selecione uma área de recebimento',
    addressEmpty: 'Endereço não pode ser vazio',
    addressDetail: 'Endereço',
    defaultAddress: 'Usar como endereço padrão',
  },
  vanAddressList: {
    add: 'Adicionar novo endereço',
  },
};
