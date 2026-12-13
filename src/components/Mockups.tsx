import type { CSSProperties } from 'react'
import { CheckIcon } from './Icons'
import './Mockups.css'

// Ilustrações animadas das telas de cada projeto. São decorativas: o texto ao lado já descreve o que fazem.

export function MockPonto() {
  return (
    <div className="mock ponto" aria-hidden="true">
      <div className="ponto__bar">
        <b>Marcaí</b>
        <span>08:02</span>
      </div>
      <div className="ponto__cam">
        <svg className="ponto__face" viewBox="0 0 200 200">
          <circle cx="100" cy="86" r="37" />
          <path d="M34 204c4-46 30-64 66-64s62 18 66 64Z" />
        </svg>
        <span className="ponto__oval" />
        <span className="ponto__scan" />
        <span className="ponto__hint">Olhe para a câmera</span>
      </div>
      <div className="ponto__sheet">
        <span className="ponto__ok">
          <CheckIcon size={20} />
        </span>
        <span>
          <b>Ponto registrado</b>
          <small>Ana Souza, entrada às 08:02</small>
        </span>
      </div>
    </div>
  )
}

function OrderCard({ id, item, price, moving }: { id: string; item: string; price: string; moving?: boolean }) {
  return (
    <div className={moving ? 'board__card board__card--moving' : 'board__card'}>
      <b>{id}</b>
      <span>{item}</span>
      <em>{price}</em>
    </div>
  )
}

export function MockBoard() {
  return (
    <div className="mock board" aria-hidden="true">
      <div className="board__top">
        <b>Pedidos de hoje</b>
        <span>Pizzaria aberta até 23h</span>
      </div>
      <div className="board__cols">
        <div className="board__col">
          <i>Novos</i>
          <OrderCard id="#1042" item="2 pizzas grandes" price="R$ 96,00" moving />
          <OrderCard id="#1043" item="Combo família" price="R$ 74,90" />
        </div>
        <div className="board__col">
          <i>Em preparo</i>
          <div className="board__gap" />
          <OrderCard id="#1040" item="Calzone e suco" price="R$ 48,00" />
        </div>
        <div className="board__col">
          <i>Saiu para entrega</i>
          <div className="board__gap" />
          <OrderCard id="#1038" item="Pizza doce" price="R$ 52,00" />
        </div>
      </div>
    </div>
  )
}

export function MockStudy() {
  return (
    <div className="mock study" aria-hidden="true">
      <div className="study__file">
        <svg viewBox="0 0 20 20" width="18" height="18">
          <path d="M5.5 2.8h6L15 6.2v11H5.5V2.8ZM11.5 2.8v3.4H15" />
        </svg>
        <span>edital-2026.pdf</span>
        <span className="study__read" />
      </div>
      <div className="study__question">
        <small>Simulado de Direito Administrativo</small>
        <p>São princípios expressos da administração pública:</p>
        <ol>
          <li>Legalidade, impessoalidade e eficiência</li>
          <li>Oralidade e informalidade</li>
          <li>Livre iniciativa e concorrência</li>
        </ol>
      </div>
      <div className="study__bars">
        <div style={{ '--to': '72%' } as CSSProperties}>
          <span>Português</span>
          <i />
        </div>
        <div style={{ '--to': '54%' } as CSSProperties}>
          <span>Raciocínio lógico</span>
          <i />
        </div>
        <div style={{ '--to': '86%' } as CSSProperties}>
          <span>Informática</span>
          <i />
        </div>
      </div>
    </div>
  )
}
