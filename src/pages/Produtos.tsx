import React, { useEffect, useState } from 'react';
import {
  IonAlert,
  IonBadge,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonChip,
  IonContent,
  IonFab,
  IonFabButton,
  IonHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonMenuButton,
  IonModal,
  IonPage,
  IonSearchbar,
  IonSelect,
  IonSelectOption,
  IonTextarea,
  IonTitle,
  IonToast,
  IonToolbar,
  useIonViewWillEnter,
} from '@ionic/react';
import {
  addOutline,
  bagHandleOutline,
  cartOutline,
  checkmarkCircleOutline,
  closeOutline,
  createOutline,
  heartOutline,
  nutritionOutline,
  pawOutline,
  refreshOutline,
  removeOutline,
  tennisballOutline,
  trashOutline,
  waterOutline,
} from 'ionicons/icons';
import {
  carregarCarrinho,
  carregarProdutos,
  carregarUsuarioLogado,
  CategoriaProduto,
  CATEGORIAS_PRODUTO,
  formatarMoeda,
  ItemCarrinho,
  Produto,
  PRODUTOS_INICIAIS,
  salvarCarrinho,
  salvarProdutos,
  Usuario,
} from '../types/petshop';
import './Produtos.css';

interface FormProduto {
  nome: string;
  categoria: CategoriaProduto;
  preco: string;
  estoque: string;
  descricao: string;
}

const FORM_PRODUTO_VAZIO: FormProduto = {
  nome: '',
  categoria: 'Rações',
  preco: '',
  estoque: '10',
  descricao: '',
};

const ICONE_CATEGORIA: Record<CategoriaProduto, string> = {
  Rações: nutritionOutline,
  Brinquedos: tennisballOutline,
  Shampoos: waterOutline,
  Acessórios: bagHandleOutline,
};

const Produtos: React.FC = () => {
  const [produtos, setProdutos] = useState<Produto[]>(() => carregarProdutos());
  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>(() =>
    carregarCarrinho()
  );
  const [usuarioLogado, setUsuarioLogado] = useState<Usuario | null>(() =>
    carregarUsuarioLogado()
  );

  const [busca, setBusca] = useState('');
  const [categoriaAtiva, setCategoriaAtiva] = useState<'Todos' | CategoriaProduto>(
    'Todos'
  );

  // Modal de Criar / Editar Produto
  const [modalProdutoAberto, setModalProdutoAberto] = useState(false);
  const [produtoEditando, setProdutoEditando] = useState<Produto | null>(null);
  const [form, setForm] = useState<FormProduto>(FORM_PRODUTO_VAZIO);
  const [produtoParaExcluir, setProdutoParaExcluir] = useState<Produto | null>(
    null
  );

  // Modal do Carrinho
  const [carrinhoAberto, setCarrinhoAberto] = useState(false);

  const [toast, setToast] = useState<{
    open: boolean;
    message: string;
    color: 'success' | 'warning';
  }>({ open: false, message: '', color: 'success' });

  useEffect(() => {
    salvarProdutos(produtos);
  }, [produtos]);

  useEffect(() => {
    salvarCarrinho(carrinho);
  }, [carrinho]);

  useIonViewWillEnter(() => {
    setUsuarioLogado(carregarUsuarioLogado());
    setProdutos(carregarProdutos());
    setCarrinho(carregarCarrinho());
  });

  const abrirNovoProduto = () => {
    setProdutoEditando(null);
    setForm(FORM_PRODUTO_VAZIO);
    setModalProdutoAberto(true);
  };

  const abrirEdicaoProduto = (produto: Produto) => {
    setProdutoEditando(produto);
    setForm({
      nome: produto.nome,
      categoria: produto.categoria,
      preco: String(produto.preco).replace('.', ','),
      estoque: String(produto.estoque),
      descricao: produto.descricao,
    });
    setModalProdutoAberto(true);
  };

  const salvarProduto = (event: React.FormEvent) => {
    event.preventDefault();
    const nomeLimpo = form.nome.trim();
    const precoNumerico = parseFloat(form.preco.replace(',', '.'));
    const estoqueNumerico = parseInt(form.estoque, 10);

    if (!nomeLimpo || Number.isNaN(precoNumerico) || precoNumerico <= 0) {
      setToast({
        open: true,
        message: 'Informe um nome e um preço válido maior que zero.',
        color: 'warning',
      });
      return;
    }

    const estoqueFinal =
      Number.isNaN(estoqueNumerico) || estoqueNumerico < 0
        ? 0
        : estoqueNumerico;

    if (produtoEditando) {
      setProdutos((prev) =>
        prev.map((p) =>
          p.id === produtoEditando.id
            ? {
                ...p,
                nome: nomeLimpo,
                categoria: form.categoria,
                preco: precoNumerico,
                estoque: estoqueFinal,
                descricao:
                  form.descricao.trim() ||
                  'Item selecionado com carinho para o bem-estar do seu pet.',
              }
            : p
        )
      );
      setToast({
        open: true,
        message: `"${nomeLimpo}" atualizado no catálogo!`,
        color: 'success',
      });
    } else {
      const novo: Produto = {
        id: `prod-${Date.now()}`,
        nome: nomeLimpo,
        categoria: form.categoria,
        preco: precoNumerico,
        estoque: estoqueFinal,
        descricao:
          form.descricao.trim() ||
          'Item selecionado com carinho para o bem-estar do seu pet.',
      };
      setProdutos((prev) => [novo, ...prev]);
      setToast({
        open: true,
        message: `"${nomeLimpo}" adicionado à loja!`,
        color: 'success',
      });
    }

    setModalProdutoAberto(false);
    setProdutoEditando(null);
    setForm(FORM_PRODUTO_VAZIO);
  };

  const confirmarExclusao = () => {
    if (!produtoParaExcluir) return;
    setProdutos((prev) => prev.filter((p) => p.id !== produtoParaExcluir.id));
    setCarrinho((prev) =>
      prev.filter((item) => item.produtoId !== produtoParaExcluir.id)
    );
    setToast({
      open: true,
      message: `"${produtoParaExcluir.nome}" removido do catálogo.`,
      color: 'success',
    });
    setProdutoParaExcluir(null);
  };

  const adicionarAoCarrinho = (produto: Produto) => {
    if (produto.estoque <= 0) {
      setToast({
        open: true,
        message: 'Esse item está temporariamente esgotado.',
        color: 'warning',
      });
      return;
    }

    const existente = carrinho.find((item) => item.produtoId === produto.id);
    if (existente && existente.quantidade >= produto.estoque) {
      setToast({
        open: true,
        message: `Você já adicionou todo o estoque disponível (${produto.estoque} un.).`,
        color: 'warning',
      });
      return;
    }

    setCarrinho((prev) =>
      existente
        ? prev.map((item) =>
            item.produtoId === produto.id
              ? { ...item, quantidade: item.quantidade + 1 }
              : item
          )
        : [...prev, { produtoId: produto.id, quantidade: 1 }]
    );

    setToast({
      open: true,
      message: `${produto.nome} foi para a sacolinha!`,
      color: 'success',
    });
  };

  const alterarQuantidade = (produtoId: string, delta: number) => {
    const produto = produtos.find((p) => p.id === produtoId);
    if (!produto) return;

    setCarrinho((prev) =>
      prev
        .map((item) => {
          if (item.produtoId !== produtoId) return item;
          const novaQtd = item.quantidade + delta;
          if (novaQtd > produto.estoque) return item;
          return { ...item, quantidade: novaQtd };
        })
        .filter((item) => item.quantidade > 0)
    );
  };

  const finalizarPedido = () => {
    setProdutos((prev) =>
      prev.map((produto) => {
        const item = carrinho.find((c) => c.produtoId === produto.id);
        if (!item) return produto;
        return {
          ...produto,
          estoque: Math.max(0, produto.estoque - item.quantidade),
        };
      })
    );
    setCarrinho([]);
    setCarrinhoAberto(false);
    setToast({
      open: true,
      message: usuarioLogado
        ? `Pedido confirmado com carinho, ${usuarioLogado.nome.split(' ')[0]}! (${usuarioLogado.nomePet} vai adorar!)`
        : 'Pedido simulado com sucesso! Obrigado por comprar na Patinhas & Carinho.',
      color: 'success',
    });
  };

  const restaurarCatalogo = () => {
    setProdutos(PRODUTOS_INICIAIS);
    setCategoriaAtiva('Todos');
    setBusca('');
    setToast({
      open: true,
      message: 'Catálogo inicial restaurado.',
      color: 'success',
    });
  };

  const totalItensCarrinho = carrinho.reduce(
    (soma, item) => soma + item.quantidade,
    0
  );

  const itensCarrinhoDetalhados = carrinho
    .map((item) => {
      const produto = produtos.find((p) => p.id === item.produtoId);
      if (!produto) return null;
      return { ...item, produto };
    })
    .filter(
      (
        item
      ): item is { produtoId: string; quantidade: number; produto: Produto } =>
        item !== null
    );

  const totalPedido = itensCarrinhoDetalhados.reduce(
    (soma, item) => soma + item.produto.preco * item.quantidade,
    0
  );

  const termo = busca.trim().toLowerCase();
  const produtosFiltrados = produtos.filter((p) => {
    const bateCategoria =
      categoriaAtiva === 'Todos' || p.categoria === categoriaAtiva;
    const bateBusca =
      p.nome.toLowerCase().includes(termo) ||
      p.descricao.toLowerCase().includes(termo) ||
      p.categoria.toLowerCase().includes(termo);
    return bateCategoria && bateBusca;
  });

  const primeiroNome = usuarioLogado?.nome.split(' ')[0];

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Patinhas &amp; Carinho</IonTitle>
          <IonButtons slot="end">
            <IonButton
              fill="clear"
              onClick={restaurarCatalogo}
              title="Restaurar catálogo inicial"
              aria-label="Restaurar catálogo inicial"
            >
              <IonIcon slot="icon-only" icon={refreshOutline} />
            </IonButton>
            <IonButton
              fill="clear"
              className="cart-toolbar-btn"
              onClick={() => setCarrinhoAberto(true)}
              aria-label="Abrir carrinho"
            >
              <IonIcon slot="icon-only" icon={cartOutline} />
              {totalItensCarrinho > 0 && (
                <IonBadge color="secondary" className="cart-badge">
                  {totalItensCarrinho}
                </IonBadge>
              )}
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="produtos-content">
        <div className="page-container">
          {/* Banner de boas-vindas humanizado */}
          <div className="loja-hero">
            <div>
              <span className="hero-pill">
                <IonIcon icon={heartOutline} />
                {primeiroNome
                  ? `Que bom te ver, ${primeiroNome}!`
                  : 'Cuidado em cada detalhe'}
              </span>
              <h1>
                {usuarioLogado?.nomePet
                  ? `Tudo para mimar ${usuarioLogado.nomePet}`
                  : 'Mimos, rações e bem-estar para o seu pet'}
              </h1>
              <p>
                Explore nossa lojinha ou gerencie o catálogo completo (criar,
                editar e remover produtos) com salvamento automático.
              </p>
            </div>
            <IonButton
              color="secondary"
              className="btn-novo-produto"
              onClick={abrirNovoProduto}
            >
              <IonIcon slot="start" icon={addOutline} />
              Novo produto
            </IonButton>
          </div>

          <IonSearchbar
            className="pet-searchbar"
            value={busca}
            placeholder="Procurar ração, bolinha, shampoo, coleira..."
            onIonInput={(e) => setBusca(String(e.detail.value ?? ''))}
          />

          {/* Filtro por categorias */}
          <div className="categorias-row">
            <IonChip
              className={`cat-chip ${
                categoriaAtiva === 'Todos' ? 'cat-chip-active' : ''
              }`}
              onClick={() => setCategoriaAtiva('Todos')}
            >
              <IonIcon icon={pawOutline} />
              <IonLabel>Todos</IonLabel>
            </IonChip>

            {CATEGORIAS_PRODUTO.map((cat) => (
              <IonChip
                key={cat}
                className={`cat-chip ${
                  categoriaAtiva === cat ? 'cat-chip-active' : ''
                }`}
                onClick={() => setCategoriaAtiva(cat)}
              >
                <IonIcon icon={ICONE_CATEGORIA[cat]} />
                <IonLabel>{cat}</IonLabel>
              </IonChip>
            ))}
          </div>

          {/* Lista de Produtos (CRUD) */}
          {produtosFiltrados.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <IonIcon icon={pawOutline} />
              </div>
              <h3>Nenhum item encontrado nessa busca</h3>
              <p>
                Troque o filtro de categoria ou adicione um produto novo para a
                sua loja.
              </p>
              <IonButton color="primary" onClick={abrirNovoProduto}>
                <IonIcon slot="start" icon={addOutline} />
                Adicionar produto
              </IonButton>
            </div>
          ) : (
            <div className="produtos-grid">
              {produtosFiltrados.map((produto) => {
                const emFalta = produto.estoque === 0;
                const estoqueBaixo = produto.estoque > 0 && produto.estoque <= 5;
                const tomVerde =
                  produto.categoria === 'Brinquedos' ||
                  produto.categoria === 'Shampoos';

                return (
                  <IonCard key={produto.id} className="produto-card">
                    <div
                      className={`produto-banner ${
                        tomVerde ? 'banner-aqua' : 'banner-blue'
                      }`}
                    >
                      <div className="produto-icone-box">
                        <IonIcon icon={ICONE_CATEGORIA[produto.categoria]} />
                      </div>
                      <IonBadge
                        className="categoria-badge"
                        color={tomVerde ? 'secondary' : 'primary'}
                      >
                        {produto.categoria}
                      </IonBadge>
                      {produto.destaque && (
                        <span className="destaque-selo">Queridinho</span>
                      )}
                    </div>

                    <IonCardContent className="produto-body">
                      <h2 className="produto-nome">{produto.nome}</h2>
                      <p className="produto-desc">{produto.descricao}</p>

                      <div className="produto-meta">
                        <span className="produto-preco">
                          {formatarMoeda(produto.preco)}
                        </span>
                        <span
                          className={`estoque-pill ${
                            emFalta
                              ? 'estoque-zero'
                              : estoqueBaixo
                              ? 'estoque-baixo'
                              : 'estoque-ok'
                          }`}
                        >
                          {emFalta
                            ? 'Esgotado'
                            : estoqueBaixo
                            ? `Restam ${produto.estoque}`
                            : `${produto.estoque} em estoque`}
                        </span>
                      </div>

                      <IonButton
                        expand="block"
                        color="primary"
                        disabled={emFalta}
                        className="btn-comprar"
                        onClick={() => adicionarAoCarrinho(produto)}
                      >
                        <IonIcon slot="start" icon={cartOutline} />
                        {emFalta ? 'Indisponível' : 'Colocar na sacolinha'}
                      </IonButton>

                      <div className="produto-crud-actions">
                        <IonButton
                          fill="clear"
                          size="small"
                          color="medium"
                          onClick={() => abrirEdicaoProduto(produto)}
                        >
                          <IonIcon slot="start" icon={createOutline} />
                          Editar
                        </IonButton>
                        <IonButton
                          fill="clear"
                          size="small"
                          color="danger"
                          onClick={() => setProdutoParaExcluir(produto)}
                        >
                          <IonIcon slot="start" icon={trashOutline} />
                          Excluir
                        </IonButton>
                      </div>
                    </IonCardContent>
                  </IonCard>
                );
              })}
            </div>
          )}
        </div>

        <IonFab slot="fixed" vertical="bottom" horizontal="end">
          <IonFabButton
            color="secondary"
            onClick={abrirNovoProduto}
            aria-label="Adicionar novo produto"
          >
            <IonIcon icon={addOutline} />
          </IonFabButton>
        </IonFab>

        {/* Modal Criar / Editar Produto */}
        <IonModal
          isOpen={modalProdutoAberto}
          onDidDismiss={() => setModalProdutoAberto(false)}
          className="pet-modal"
        >
          <IonHeader>
            <IonToolbar>
              <IonTitle>
                {produtoEditando ? 'Editar produto' : 'Novo produto'}
              </IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={() => setModalProdutoAberto(false)}>
                  <IonIcon slot="icon-only" icon={closeOutline} />
                </IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>

          <IonContent className="modal-content">
            <form onSubmit={salvarProduto} className="pet-form">
              <IonItem className="pet-input-item" lines="none">
                <IonInput
                  label="Nome do produto"
                  labelPlacement="floating"
                  placeholder="Ex: Shampoo Neutro Pelos Claros"
                  value={form.nome}
                  onIonInput={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      nome: String(e.detail.value ?? ''),
                    }))
                  }
                />
              </IonItem>

              <IonItem className="pet-input-item" lines="none">
                <IonSelect
                  label="Categoria"
                  labelPlacement="floating"
                  value={form.categoria}
                  onIonChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      categoria: e.detail.value as CategoriaProduto,
                    }))
                  }
                >
                  {CATEGORIAS_PRODUTO.map((cat) => (
                    <IonSelectOption key={cat} value={cat}>
                      {cat}
                    </IonSelectOption>
                  ))}
                </IonSelect>
              </IonItem>

              <div className="form-row">
                <IonItem className="pet-input-item" lines="none">
                  <IonInput
                    label="Preço (R$)"
                    labelPlacement="floating"
                    placeholder="49,90"
                    value={form.preco}
                    onIonInput={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        preco: String(e.detail.value ?? ''),
                      }))
                    }
                  />
                </IonItem>

                <IonItem className="pet-input-item" lines="none">
                  <IonInput
                    type="number"
                    label="Estoque"
                    labelPlacement="floating"
                    value={form.estoque}
                    onIonInput={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        estoque: String(e.detail.value ?? ''),
                      }))
                    }
                  />
                </IonItem>
              </div>

              <IonItem className="pet-input-item" lines="none">
                <IonTextarea
                  label="Descrição carinhosa"
                  labelPlacement="floating"
                  rows={3}
                  placeholder="Conte por que os pets vão gostar desse item..."
                  value={form.descricao}
                  onIonInput={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      descricao: String(e.detail.value ?? ''),
                    }))
                  }
                />
              </IonItem>

              <IonButton
                type="submit"
                expand="block"
                color="secondary"
                className="btn-submit-pet"
              >
                {produtoEditando ? 'Salvar alterações' : 'Publicar na loja'}
              </IonButton>
            </form>
          </IonContent>
        </IonModal>

        {/* Modal do Carrinho */}
        <IonModal
          isOpen={carrinhoAberto}
          onDidDismiss={() => setCarrinhoAberto(false)}
          className="pet-modal"
        >
          <IonHeader>
            <IonToolbar>
              <IonTitle>Sua sacolinha</IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={() => setCarrinhoAberto(false)}>
                  <IonIcon slot="icon-only" icon={closeOutline} />
                </IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>

          <IonContent className="modal-content">
            {itensCarrinhoDetalhados.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">
                  <IonIcon icon={cartOutline} />
                </div>
                <h3>Sua sacolinha ainda está vazia</h3>
                <p>Escolha um mimo, ração ou brinquedo para o seu pet.</p>
                <IonButton
                  color="primary"
                  onClick={() => setCarrinhoAberto(false)}
                >
                  Ver produtos
                </IonButton>
              </div>
            ) : (
              <>
                <div className="carrinho-lista">
                  {itensCarrinhoDetalhados.map(({ produto, quantidade }) => (
                    <div key={produto.id} className="carrinho-item">
                      <div className="carrinho-item-info">
                        <h4>{produto.nome}</h4>
                        <span>{formatarMoeda(produto.preco)} / un.</span>
                      </div>
                      <div className="carrinho-controles">
                        <IonButton
                          fill="outline"
                          size="small"
                          onClick={() => alterarQuantidade(produto.id, -1)}
                          aria-label="Diminuir quantidade"
                        >
                          <IonIcon slot="icon-only" icon={removeOutline} />
                        </IonButton>
                        <strong>{quantidade}</strong>
                        <IonButton
                          fill="outline"
                          size="small"
                          disabled={quantidade >= produto.estoque}
                          onClick={() => alterarQuantidade(produto.id, 1)}
                          aria-label="Aumentar quantidade"
                        >
                          <IonIcon slot="icon-only" icon={addOutline} />
                        </IonButton>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="carrinho-resumo">
                  <div className="resumo-linha">
                    <span>Total do pedido</span>
                    <strong>{formatarMoeda(totalPedido)}</strong>
                  </div>
                  <IonButton
                    expand="block"
                    color="secondary"
                    className="btn-submit-pet"
                    onClick={finalizarPedido}
                  >
                    <IonIcon slot="start" icon={checkmarkCircleOutline} />
                    Finalizar pedido (simulação)
                  </IonButton>
                </div>
              </>
            )}
          </IonContent>
        </IonModal>

        <IonAlert
          isOpen={!!produtoParaExcluir}
          header="Remover produto?"
          message={
            produtoParaExcluir
              ? `Quer mesmo remover "${produtoParaExcluir.nome}" da loja?`
              : ''
          }
          onDidDismiss={() => setProdutoParaExcluir(null)}
          buttons={[
            { text: 'Cancelar', role: 'cancel' },
            {
              text: 'Sim, remover',
              role: 'destructive',
              handler: confirmarExclusao,
            },
          ]}
        />

        <IonToast
          isOpen={toast.open}
          message={toast.message}
          color={toast.color}
          duration={2600}
          position="bottom"
          onDidDismiss={() => setToast((prev) => ({ ...prev, open: false }))}
        />
      </IonContent>
    </IonPage>
  );
};

export default Produtos;
