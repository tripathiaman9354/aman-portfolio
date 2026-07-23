import useMatrixRain from '../hooks/useMatrixRain'

function MatrixBackground({ theme }) {
  const canvasRef = useMatrixRain(theme)

  return (
    <canvas
      ref={canvasRef}
      id="bg-canvas"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  )
}

export default MatrixBackground
