import type { ReactElement } from 'react'

import { NavLink } from 'react-router-dom'

export function NotFoundPage(): ReactElement {
  return (
    <>
      <h1>Страница не найдена</h1>
      <NavLink className="return-link" to="/">Вернуться в студию</NavLink>
    </>
  )
}
