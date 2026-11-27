import CardDeServico from '../components/CardDeServico';
import ImagemGenerica from '../assets/ImagemGenerica.jpeg';

function Servicos() {

    return (

        <section>
            <h1>Serviços Advocatícios</h1>

            <CardDeServico titulo="Registro de Marca" descricao="O titular do registro de marca possui exclusividade de seu uso em todo território nacional." imagem={ImagemGenerica} />
            <CardDeServico titulo="Registro de Patente" descricao="A titularidade da patente garante o direito de exclusividade sobre a invenção ou modelo de utilidade." imagem={ImagemGenerica}  />
            <CardDeServico titulo="Registro de Programa de Computador" descricao="O registro de programa de computador garante ao titular a comprovação de autoria e outros benefícios." imagem={ImagemGenerica}  />

        </section>
    );
    

}

export default Servicos;