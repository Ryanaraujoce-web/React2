export default function App() {
  const alunos = ["Lazaro", "Ryan", "Lacerda"];

  return (
    <div style={{ padding: 20 }}>
      <ul>
        {alunos.map((aluno, index) => (
          <li key={index}> {aluno} </li>
        ))}
      </ul>
    </div>
  );
}
