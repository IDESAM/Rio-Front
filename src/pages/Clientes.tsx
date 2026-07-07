import { useState } from "react";
import CardCliente from "../components/Cards/CardCliente/CardCliente";
import { useClientes } from "../hooks/clientes/useClientes";
import BotaoCadastro from "../components/BotaoCadastro";
import FormAtualizaCliente from "../components/FormAtualizaCliente/FormAtualizaCliente";
import AdicionarImagens from "../components/AdicionarImagens/AdicionarImagens";
import useAtualizarCliente from "../hooks/clientes/useAtualizarCliente";
import { getErrorMessage } from "../utils/errors";

type View = "list" | "edit" | "image";

export default function Clientes() {
  const {
    clientes = [],
    erroClientes,
    loadingClientes,
    refetchClientes
  } = useClientes();
  const { atualizarCliente, loadingAtualizar } = useAtualizarCliente();

  const [view, setView] = useState<View>("list");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);

  const saving = loadingAtualizar;

  const openFor = (id: number, next: View) => {
    setSelectedId(id);
    setView(next);
    setLocalError(null);
  };

  const voltar = () => {
    setSelectedId(null);
    setView("list");
    setLocalError(null);
  };

  const handleAtualizarImagem = async (imagem: string) => {
    if (!selectedId) return;

    try {
      setLocalError(null);
      const clienteAtualizado = await atualizarCliente(selectedId, { imagem });

      if (!clienteAtualizado) {
        setLocalError("Falha ao atualizar a logo do cliente.");
        return;
      }

      await refetchClientes();
      voltar();
    } catch (e: unknown) {
      setLocalError(getErrorMessage(e, "Falha ao atualizar a logo do cliente."));
    }
  };

  if (loadingClientes) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-8">
        <section className="mx-auto max-w-7xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <h1 className="text-3xl font-bold text-slate-900">Clientes Cadastrados</h1>
          <p className="mt-3 text-slate-600">Carregando clientes...</p>
        </section>
      </div>
    );
  }

  if (erroClientes) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-8">
        <section className="mx-auto max-w-7xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <h1 className="text-3xl font-bold text-slate-900">Clientes Cadastrados</h1>
          <p className="mt-3 mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">Erro: {erroClientes}</p>
          <BotaoCadastro text="Tentar novamente" onClick={() => refetchClientes()} />
        </section>
      </div>
    );
  }

  let content: JSX.Element;

  switch (view) {
    case "list":
      content = (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {clientes.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-slate-600">Nenhum cliente cadastrado.</p>
          ) : (
            clientes.map((cliente) => (
              <article key={cliente.id} className="flex flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <CardCliente cliente={cliente} />
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">ID #{cliente.id}</span>

                <div className="grid w-full grid-cols-1 gap-2">
                  <button
                    type="button"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:cursor-not-allowed disabled:opacity-50"
                    onClick={() => openFor(cliente.id, "edit")}
                    disabled={saving}
                  >
                    Editar dados
                  </button>

                  <button
                    type="button"
                    className="rounded-lg border border-emerald-600 px-4 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50 focus:outline-none focus:ring-2 focus:ring-emerald-300 disabled:cursor-not-allowed disabled:opacity-50"
                    onClick={() => openFor(cliente.id, "image")}
                    disabled={saving}
                  >
                    Atualizar logo
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      );
      break;

    case "image": {
      const clienteSelecionado = clientes.find((c) => c.id === selectedId);

      if (!clienteSelecionado) {
        content = <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">Cliente não encontrado.</p>;
        break;
      }

      content = (
        <div className="max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">Logo do cliente</p>
              <h2 className="text-2xl font-bold text-slate-900">{clienteSelecionado.nome}</h2>
              <p className="mt-1 text-sm text-slate-600">Cole um link direto de imagem ou um link do Google Drive para atualizar a logo exibida nos cards.</p>
            </div>
            <BotaoCadastro text={saving ? "Salvando..." : "Voltar"} onClick={voltar} />
          </div>

          <div className="mb-5 flex justify-center rounded-xl bg-slate-50 p-5 ring-1 ring-slate-200">
            <CardCliente cliente={clienteSelecionado} />
          </div>

          <AdicionarImagens onSubmit={handleAtualizarImagem} />
          {localError && <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{localError}</p>}
        </div>
      );
      break;
    }

    case "edit": {
      const clienteSelecionado = clientes.find((c) => c.id === selectedId);

      if (!clienteSelecionado) {
        content = <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">Cliente não encontrado.</p>;
        break;
      }

      content = (
        <FormAtualizaCliente
          cliente={clienteSelecionado}
          onCancel={voltar}
          onSuccess={async () => {
            await refetchClientes();
            voltar();
          }}
        />
      );
      break;
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      <section className="mx-auto max-w-7xl">
        <div className="mb-8 rounded-2xl bg-gradient-to-r from-emerald-800 to-emerald-600 p-8 text-white shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-100">Gestão de clientes</p>
          <h1 className="mt-2 text-3xl font-bold">Clientes Cadastrados</h1>
          <p className="mt-2 max-w-2xl text-emerald-50">Edite informações cadastrais e atualize a logo dos clientes mantendo a pré-visualização antes de salvar.</p>
        </div>
        {content}
      </section>
    </div>
  );
}
