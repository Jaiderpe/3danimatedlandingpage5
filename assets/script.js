document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("growthChart")
  if (canvas) {
    const ctx = canvas.getContext("2d")

    // Configurar tamaño del canvas
    const resizeCanvas = () => {
      const container = canvas.parentElement
      canvas.width = container.offsetWidth
      canvas.height = container.offsetHeight
      drawChart()
    }

    window.addEventListener("resize", resizeCanvas)
    resizeCanvas()

    // Datos del gráfico
    const data = {
      labels: ["Año 1", "Año 2", "Año 3", "Año 4", "Año 5"],
      datasets: [
        {
          label: "Plan Estratégico",
          data: [100, 115, 132, 152, 175],
          color: "#166534",
          points: [],
        },
        {
          label: "Plan Ejecutivo",
          data: [100, 125, 156, 195, 244],
          color: "#22c55e",
          points: [],
        },
        {
          label: "Plan Elite",
          data: [100, 135, 182, 246, 332],
          color: "#d4af37",
          points: [],
        },
      ],
    }

    let animationProgress = 0
    const animationDuration = 2000
    let startTime = null

    function drawChart() {
      const padding = 60
      const chartWidth = canvas.width - padding * 2
      const chartHeight = canvas.height - padding * 2

      // Limpiar canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Dibujar grid
      ctx.strokeStyle = "rgba(214, 211, 209, 0.3)"
      ctx.lineWidth = 1

      for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight / 5) * i
        ctx.beginPath()
        ctx.moveTo(padding, y)
        ctx.lineTo(canvas.width - padding, y)
        ctx.stroke()
      }

      // Calcular posiciones de puntos
      const xStep = chartWidth / (data.labels.length - 1)
      const maxValue = Math.max(...data.datasets.flatMap((d) => d.data))

      data.datasets.forEach((dataset) => {
        dataset.points = dataset.data.map((value, index) => ({
          x: padding + xStep * index,
          y: canvas.height - padding - (value / maxValue) * chartHeight,
        }))
      })

      // Dibujar líneas y puntos con animación
      data.datasets.forEach((dataset, datasetIndex) => {
        ctx.strokeStyle = dataset.color
        ctx.fillStyle = dataset.color
        ctx.lineWidth = 4
        ctx.lineJoin = "round"
        ctx.lineCap = "round"

        // Dibujar línea
        ctx.beginPath()
        dataset.points.forEach((point, index) => {
          const progress = Math.min(1, animationProgress)
          const animatedIndex = progress * (dataset.points.length - 1)

          if (index <= animatedIndex) {
            if (index === 0) {
              ctx.moveTo(point.x, point.y)
            } else {
              const prevPoint = dataset.points[index - 1]
              const segmentProgress = Math.min(1, animatedIndex - (index - 1))
              const x = prevPoint.x + (point.x - prevPoint.x) * segmentProgress
              const y = prevPoint.y + (point.y - prevPoint.y) * segmentProgress
              ctx.lineTo(x, y)
            }
          }
        })
        ctx.stroke()

        // Dibujar puntos
        dataset.points.forEach((point, index) => {
          const progress = Math.min(1, animationProgress)
          const animatedIndex = progress * (dataset.points.length - 1)

          if (index <= animatedIndex) {
            // Punto exterior
            ctx.beginPath()
            ctx.arc(point.x, point.y, 8, 0, Math.PI * 2)
            ctx.fill()

            // Punto interior (blanco)
            ctx.fillStyle = "white"
            ctx.beginPath()
            ctx.arc(point.x, point.y, 4, 0, Math.PI * 2)
            ctx.fill()
            ctx.fillStyle = dataset.color

            // Valor del punto
            ctx.font = "bold 14px Inter"
            ctx.textAlign = "center"
            ctx.fillText(dataset.data[index], point.x, point.y - 15)
          }
        })
      })

      // Dibujar labels del eje X
      ctx.fillStyle = "#78716c"
      ctx.font = "14px Inter"
      ctx.textAlign = "center"
      data.labels.forEach((label, index) => {
        const x = padding + xStep * index
        ctx.fillText(label, x, canvas.height - padding + 30)
      })
    }

    // Animar gráfico
    function animate(timestamp) {
      if (!startTime) startTime = timestamp
      const elapsed = timestamp - startTime

      animationProgress = Math.min(elapsed / animationDuration, 1)
      drawChart()

      if (animationProgress < 1) {
        requestAnimationFrame(animate)
      }
    }

    // Observer para iniciar animación cuando entre en viewport
    const chartObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startTime) {
            requestAnimationFrame(animate)
          }
        })
      },
      { threshold: 0.3 },
    )

    chartObserver.observe(canvas)
  }

  const bars = document.querySelectorAll(".bar")
  bars.forEach((bar) => {
    const value = bar.dataset.value
    bar.style.setProperty("--bar-height", value)
  })

  // Observer para animar barras cuando entren en viewport
  const barObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = "running"
        }
      })
    },
    { threshold: 0.5 },
  )

  bars.forEach((bar) => {
    barObserver.observe(bar)
  })

  const pricingCards = document.querySelectorAll(".pricing-card")
  pricingCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      const centerX = rect.width / 2
      const centerY = rect.height / 2

      const rotateX = ((y - centerY) / centerY) * 12
      const rotateY = ((x - centerX) / centerX) * 12

      card.style.transform = `perspective(1500px) rotateX(${-rotateX}deg) rotateY(${rotateY}deg) translateZ(30px) scale(1.02)`
    })

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1500px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)"
    })
  })
})
