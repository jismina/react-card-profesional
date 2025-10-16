import './App.css'
import fotoPerfil from './assets/fotoperfil.jpeg'


function App() {
  
  const nombre = "Milena Alache"
  const profesion = "Desarrolladora Frontend"
  const edad = 19
  const ciudad = "Guayaquil"
  const habilidades = ["React", "JavaScript", "CSS"]
  const disponible = true
  const email = "jisminaa10@gmail.com"
  const aniosExperiencia = edad - 18 


  return (
    <div className="card">
      <h1>Perfil Profesional</h1>

      <div className="perfil">
        <img src={fotoPerfil} alt="Foto de perfil" className="foto" />

        <h2>{nombre}</h2>
        <p><strong>Profesión:</strong> {profesion}</p>
        <p><strong>Edad:</strong> {edad} años</p>
        <p><strong>Ciudad:</strong> {ciudad}</p>
        <p><strong>Email:</strong> {email}</p>
        <p><strong>Años de experiencia:</strong> {aniosExperiencia}</p>

        <p>
          <strong>Estado:</strong> {disponible ? '✅ Disponible' : '❌ No disponible'}
        </p>

        <h3>Habilidades:</h3>
        <p>{habilidades.join(', ')}</p>
      </div>
    </div>
  )
}

export default App