import { API_URL } from "./api";

export async function RelatarProblema(idSolicitacao, idAutor, idPrestador, idCliente, relato) {
    try {
        const agora = new Date();
        const dataLocal = agora.getFullYear() + '-' +
            String(agora.getMonth() + 1).padStart(2, '0') + '-' +
            String(agora.getDate()).padStart(2, '0') + ' ' +
            String(agora.getHours()).padStart(2, '0') + ':' +
            String(agora.getMinutes()).padStart(2, '0') + ':' +
            String(agora.getSeconds()).padStart(2, '0');

        const response = await fetch (
            `${API_URL}/problemasRelatados`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    id_solicitacao: idSolicitacao,
                    id_autor_relato: idAutor,
                    id_prestador: idPrestador,
                    id_cliente: idCliente,
                    descricao: relato,
                    data_relato: dataLocal
                })
            }
        );
        
        if (!response.ok) {
            const erroTexto = await response.text();
            console.log("Detalhe do erro do servidor:", erroTexto);
        }


        return response.ok;
    } catch (error) {
            console.log(
            "Erro ao relatar problema: ", error
        )
    }
}