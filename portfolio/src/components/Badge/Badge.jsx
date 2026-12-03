function Badge({ texto, cor = 'neutra', icone: Icone }) {
  return (
    <span className={`etiqueta etiqueta--${cor}`}>
      {Icone && <Icone aria-hidden="true" />}
      {texto}
    </span>
  )
}

export default Badge