import './App.css';
import Button from './Components/Button'
import { useRef, useState } from 'react';
import Card from './Components/Card';
import StateLift from './Components/StateLift';

function App() {
  const [count, setCount] = useState(0);
  const list = ["teste 1", "test 2"];
  const [password, setPassword] = useState("");
  const [nome, setNome] = useState("");
  const submitMethod = (e) => e.preventDefault;
  const [lift, setLift] = useState("");
  const buttonRef = useRef(null);
  const [dados, setDados] = useState({ nome: '', email: '' });

  function handleChange(event) {
    const { name, value } = event.target;
    setDados(prevDados => ({
      ...prevDados,
      [name]: value
    }));
  };

  function handleClick(e) {
    e.preventDefault();

    buttonRef.current.type === 'password' ? buttonRef.current.type = 'text' : buttonRef.current.type = 'password';
  }

  return (
    <div className="mx-auto text-center bg-black w-full h-screen text-white">
      <Card>
        <div>teste aaa</div>
        <h1>teste</h1>
      </Card>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>add</button>
      <Button name="teste" func={() => setCount(count + 1)} />
      <StateLift setLift={setLift} />
      <p>{lift}</p>
      {
        list.map((nome, index) => (
          <div key={index}>
            {nome}
          </div>
        ))
      }

      {
        list.filter((nome) => (
          <div>{nome}</div>
        ))
      }

      <form onSubmit={submitMethod}>
        <div>
          <p>Seu nome: {nome}</p>
          <input className="rounded outline p-1 m-2 text-black" type='text' onChange={(e) => setNome(e.target.value)} placeholder='Digite seu nome!' value={nome} />
        </div>
        <div>
          <input className="rounded outline p-1 m-2 text-black"
            type='password'
            ref={buttonRef}
            onChange={(e) => setPassword(e.target.value)}
            placeholder='Digite sua senha'
            value={password} />
          <button onClick={handleClick}>mostrar senha</button>
        </div>
        <button className='bg-white text-black px-2 rounded' disabled={nome.length <= 0 && password.length <= 0 ? true : false} >cadastrar</button>
      </form>

      {nome.length > 0 && <h1>Seja bem-vindo {nome}</h1>}
      <input className="rounded outline p-1 m-2 text-black"
        type='text'
        name='nome'
        onChange={handleChange}
        placeholder='Digite seu nome teste!'
        value={dados.nome} />

      <input className="rounded outline p-1 m-2 text-black"
        type='text'
        name='email'
        onChange={handleChange}
        placeholder='Digite seu email teste!'
        value={dados.email} />
        <div>email teste: {dados.email} nome teste: {dados.nome}</div>
    </div>
  );
}
//{count > 0 && <h2>Você tem {count} mensagens não lidas.</h2> } renderiza o h2 se for verdadeiro
//caso um componente precise de mais de um elemento podemos utilizar o <> </> fragment
//className ao inves de class pois class e uma palavra reservada do javascript
//state lift usado pra compartilhar state 
export default App;
