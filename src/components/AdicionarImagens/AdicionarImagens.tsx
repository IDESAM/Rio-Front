import { useEffect, useState } from "react";

interface Props {
    onSubmit: (href: string) => void | Promise<void>;
}

export default function AdicionarImagens({ onSubmit }: Props) {
    const [add, setAdd] = useState(false);
    const [salvando, setSalvando] = useState(false);
    const [link, setLink] = useState("");
    const [imagemValida, setImagemValida] = useState(false);
    const [previewTipo, setPreviewTipo] = useState<"drive" | "direto" | null>(null);
    const [urlPreview, setUrlPreview] = useState("");

    useEffect(() => {
        setImagemValida(false);
        setPreviewTipo(null);
        setUrlPreview("");

        if (!link) return;

        const matchDrive = link.match(/\/file\/d\/([a-zA-Z0-9_-]+)\//);

        if (matchDrive && matchDrive[1]) {
            const id = matchDrive[1];
            const iframeUrl = `https://drive.google.com/file/d/${id}/preview`;
            //const downloadUrl = `https://drive.google.com/file/d/${id}/view?usp=sharing`;

            setPreviewTipo("drive");
            setUrlPreview(iframeUrl);
            setImagemValida(true); // assume válido se for drive
        } else {
            // É link direto de imagem — tenta validar carregando a imagem
            setPreviewTipo("direto");
            setUrlPreview(link);
        }
    }, [link]);

    const handleSalvar = async () => {
        setSalvando(true);

        try {
            await onSubmit(link.trim());
            setLink("");
            setAdd(false);
        } finally {
            setSalvando(false);
        }
    };

    return (
        <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm">
            {!add && (
                <button
                    onClick={() => setAdd(true)}
                    className="rounded-lg bg-emerald-600 px-4 py-2 font-semibold text-white transition hover:bg-emerald-700"
                >
                    + Adicionar imagem/logo
                </button>
            )}

            {add && (
                <div className="flex flex-col gap-4 mt-4">
                    <input
                        type="text"
                        placeholder="Insira o link da imagem (Drive ou direto)"
                        className="rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                        value={link}
                        onChange={(e) => setLink(e.target.value)}
                    />

                    {/* Preview da imagem */}
                    {previewTipo === "drive" && (
                        <iframe
                            src={urlPreview}
                            width="320"
                            height="240"
                            allow="autoplay"
                            className="rounded-xl border border-slate-200 shadow-sm"
                        ></iframe>
                    )}

                    {previewTipo === "direto" && (
                        <img
                            src={urlPreview}
                            alt="Pré-visualização"
                            className="max-h-64 max-w-xs rounded-xl border border-slate-200 object-contain shadow-sm"
                            onLoad={() => setImagemValida(true)}
                            onError={() => setImagemValida(false)}
                        />
                    )}

                    <button
                        disabled={!imagemValida || salvando}
                        onClick={handleSalvar}
                        className={`rounded-lg px-4 py-2 font-semibold text-white transition ${imagemValida && !salvando
                                ? "bg-emerald-600 hover:bg-emerald-700"
                                : "cursor-not-allowed bg-slate-400"
                            }`}
                    >
                        {salvando ? "Salvando..." : "Salvar"}
                    </button>
                </div>
            )}
        </div>
    );
}
