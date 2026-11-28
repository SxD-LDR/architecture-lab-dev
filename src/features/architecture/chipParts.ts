export const chipParts = {
  substrate: {
    name: 'Substrato',
    color: '#4a7e79',
    description: 'Sustenta o die e leva sinais e alimentação entre o silício e a placa. As trilhas e os contatos são simplificados.',
  },
  cores: {
    name: 'Núcleos',
    color: '#538fb8',
    description: 'Executam instruções. Núcleos adicionais podem trabalhar em partes independentes de um programa.',
  },
  cache: {
    name: 'Cache',
    color: '#d8a35b',
    description: 'Memória próxima às unidades de execução que reduz a latência de acesso a dados e instruções reutilizados.',
  },
  interconnect: {
    name: 'Interconexão',
    color: '#40b6ff',
    description: 'Transporta dados e sinais entre núcleos, caches e outras unidades. As linhas representam caminhos conceituais.',
  },
  heatsink: {
    name: 'Dissipador',
    color: '#bcc5ce',
    description: 'Transfere calor para o ambiente. Nesta vista, o dissipador está deslocado para deixar o die visível.',
  },
} as const

export type ChipPart = keyof typeof chipParts
export const chipPartIds = Object.keys(chipParts) as ChipPart[]

export type ViewAction = 'rotate-left' | 'rotate-right' | 'zoom-in' | 'zoom-out' | 'reset'
export type ViewCommand = { action: ViewAction; revision: number }
