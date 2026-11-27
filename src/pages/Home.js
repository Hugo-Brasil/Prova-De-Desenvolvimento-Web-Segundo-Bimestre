import Apresentacao from '../components/Apresentacao';

function Home({nomeDoUsuario}){
    return (
        <section>
            <Apresentacao nomeDoUsuario={nomeDoUsuario}/>

        </section>
    );
}

export default Home;