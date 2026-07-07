import { useState } from "react";
import { ICliente } from "../../interfaces/cliente.interface";
import type { ICertificado } from "../../interfaces/certificado.interface";
import { getClienteMapaKey } from "../../utils/certificadoSaf";
import CardCliente from "../Cards/CardCliente/CardCliente";
import styles from "./SectionClientes.module.scss";

interface ClienteComAno extends ICliente {
    ano: number;
}

interface Props {
    clientes: ICliente[];
    certificados: ICertificado[];
    selecionaCliente?: (nomeCliente: string) => void;
}

const CLIENTES_POR_PAGINA = 9;

function certificadoMaisRecente(certificados: ICertificado[]) {
    return [...certificados]
        .filter((certificado) => certificado.codigo)
        .sort((a, b) => (b.ano || 0) - (a.ano || 0))[0];
}

export default function SectionClientes({ clientes, certificados, selecionaCliente }: Props) {
    const [paginaAtual, setPaginaAtual] = useState(1);
    const nomeParaGrupo = new Map<string, ICliente[]>();
    const certificadosPorCliente = new Map<string, ICertificado[]>();

    for (const cliente of clientes) {
        const key = getClienteMapaKey(cliente);
        if (!key) continue;

        if (!nomeParaGrupo.has(key)) nomeParaGrupo.set(key, []);
        nomeParaGrupo.get(key)!.push(cliente);
    }

    for (const certificado of certificados) {
        const key = getClienteMapaKey(certificado.cliente);
        if (!key) continue;

        if (!certificadosPorCliente.has(key)) certificadosPorCliente.set(key, []);
        certificadosPorCliente.get(key)!.push(certificado);
    }

    const clientesFiltrados: ClienteComAno[] = Array.from(nomeParaGrupo.values()).map((grupo) => {
        const key = getClienteMapaKey(grupo[0]);
        const certificadosDoGrupo = key ? certificadosPorCliente.get(key) ?? [] : [];
        const certificadoRecente = certificadoMaisRecente(certificadosDoGrupo);
        const comImagem = grupo.find((cliente) => !!cliente.imagem);
        const escolhido = comImagem || grupo[0];

        return {
            ...escolhido,
            ano: certificadoRecente?.ano || 0,
        };
    });

    clientesFiltrados.sort((a, b) => b.ano - a.ano);

    const totalPaginas = Math.ceil(clientesFiltrados.length / CLIENTES_POR_PAGINA);
    const inicio = (paginaAtual - 1) * CLIENTES_POR_PAGINA;
    const clientesPagina = clientesFiltrados.slice(inicio, inicio + CLIENTES_POR_PAGINA);

    return (
        <div className={styles.container}>
            <div className={styles.containerClientes}>
                {clientesPagina.map((cliente) => (
                    <div
                        key={cliente.id}
                        onClick={() => selecionaCliente?.(cliente.nome)}
                    >
                        <CardCliente cliente={cliente} />
                    </div>
                ))}
            </div>

            {totalPaginas > 1 && (
                <div className="flex justify-center items-center gap-4 mt-4 text-sm">
                    <button
                        onClick={() => setPaginaAtual((prev) => Math.max(prev - 1, 1))}
                        disabled={paginaAtual === 1}
                        className={`px-3 py-1 rounded-md transition 
                            ${paginaAtual === 1
                                ? "text-gray-400 cursor-not-allowed bg-gray-100"
                                : "text-blue-600 hover:text-white hover:bg-blue-600 cursor-pointer"}`}
                    >
                        Anterior
                    </button>

                    <span className="text-gray-600 font-medium">
                        Página {paginaAtual} de {totalPaginas}
                    </span>

                    <button
                        onClick={() => setPaginaAtual((prev) => Math.min(prev + 1, totalPaginas))}
                        disabled={paginaAtual === totalPaginas}
                        className={`px-3 py-1 rounded-md transition 
                            ${paginaAtual === totalPaginas
                                ? "text-gray-400 cursor-not-allowed bg-gray-100"
                                : "text-blue-600 hover:text-white hover:bg-blue-600 cursor-pointer"}`}
                    >
                        Próxima
                    </button>
                </div>
            )}
        </div>
    );
}
