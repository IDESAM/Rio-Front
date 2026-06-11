import { ICertificado } from "../../interfaces/certificado.interface";

interface Props {
    certificadoCriado: ICertificado | null;
    errorCertificado: string | null;
    certificadoJaCriado: boolean;
    onResetErro?: () => void;
    onPularCertificado?: () => void;
}

export default function StatusDoPlantio({ certificadoCriado, errorCertificado, certificadoJaCriado, onResetErro, onPularCertificado }: Props) {
    return (
        <div>
            {certificadoCriado && !errorCertificado && !certificadoJaCriado && (
                <p className="text-green-500 mt-2">✅ Certificado cadastrado/atualizado com sucesso!</p>
            )}

            {certificadoJaCriado && (
                <p className="text-red-500 mt-2">⚠️ Certificado com esta SAF já consta no banco de dados.</p>
            )}

            {errorCertificado && (
                <div className="text-red-500 mt-2">
                    ❌ Erro ao cadastrar certificado: {errorCertificado}
                    <div className="mt-3 flex flex-wrap gap-2">
                        {onResetErro && (
                            <button onClick={onResetErro} className="rounded bg-blue-600 px-3 py-1 text-sm text-white">
                                Tentar novamente
                            </button>
                        )}
                        {onPularCertificado && (
                            <button onClick={onPularCertificado} className="rounded bg-gray-600 px-3 py-1 text-sm text-white">
                                Pular certificado
                            </button>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
