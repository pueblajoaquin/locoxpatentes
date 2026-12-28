const FAQ = [
  {
    question: '¿Por qué mi envío quedó “superado”?',
    answer: [
      'Todos los envíos esperan moderación. Si se aprueba una patente más nueva que la tuya, tu envío queda superado: ya no puede ser la punta, se borra su foto y te avisamos por correo.',
      'No es un rechazo: el envío estuvo bien, pero la punta avanzó. Los superados no cuentan para los rankings. Para que no se pisen entre sí, una patente más nueva no se puede aprobar si hay una pendiente más vieja enviada antes: primero se decide esa.'
    ]
  },
  {
    question: '¿Cuánto tarda en aparecer mi patente?',
    answer: [
      'Un moderador revisa cada envío; no hay un tiempo fijo. Hasta que se apruebe no aparece como punta ni suma en los rankings. Podés seguir el estado en “Mis envíos”.'
    ]
  },
  {
    question: '¿Qué pasa si rechazan mi envío?',
    answer: [
      'Ves el motivo en “Mis envíos” y la foto se borra. Si la patente sigue siendo más nueva que la punta actual, la podés volver a enviar.'
    ]
  },
  {
    question: '¿Cómo se calcula el ranking de tiempo?',
    answer: [
      'Suma el tiempo que cada usuario estuvo como punta, contado desde que envió la patente (no desde que se aprobó) y solo con envíos aprobados. Si se aprueba tarde, el tiempo arranca en la fecha más tardía entre el envío y el inicio de la punta anterior, para que no se superpongan.'
    ]
  }
]

export default function Faq () {
  return (
    <section className='card faq' id='preguntas'>
      <h2 className='label'>Preguntas frecuentes</h2>
      {FAQ.map(({ question, answer }) => (
        <details className='faq-item' key={question}>
          <summary>{question}</summary>
          {answer.map((paragraph) => <p className='muted' key={paragraph}>{paragraph}</p>)}
        </details>
      ))}
    </section>
  )
}
