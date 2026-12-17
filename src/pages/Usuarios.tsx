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
  IonTitle,
  IonToast,
  IonToolbar,
  useIonViewWillEnter,
} from '@ionic/react';
import {
  addOutline,
  callOutline,
  closeOutline,
  createOutline,
  eyeOffOutline,
  eyeOutline,
  lockClosedOutline,
  mailOutline,
  pawOutline,
  peopleOutline,
  personAddOutline,
  personOutline,
  refreshOutline,
  trashOutline,
} from 'ionicons/icons';
import {
  carregarUsuarioLogado,
  carregarUsuarios,
  ESPECIES_PET,
  EspeciePet,
  limparUsuarioLogado,
  salvarUsuarioLogado,
  salvarUsuarios,
  Usuario,
  USUARIOS_INICIAIS,
} from '../types/petshop';
import './Usuarios.css';

interface FormUsuario {
  nome: string;
  email: string;
  telefone: string;
  nomePet: string;
  especiePet: EspeciePet;
  senha: string;
}

const FORM_VAZIO: FormUsuario = {
  nome: '',
  email: '',
  telefone: '',
  nomePet: '',
  especiePet: 'Cachorro',
  senha: '',
};

const obterIniciais = (nome: string): string => {
  const partes = nome.trim().split(/\s+/).filter(Boolean);
  if (partes.length === 0) return 'PC';
  if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
  return `${partes[0][0]}${partes[partes.length - 1][0]}`.toUpperCase();
};

const Usuarios: React.FC = () => {
  // useState conectado à memória persistente (localStorage)
  const [usuarios, setUsuarios] = useState<Usuario[]>(() => carregarUsuarios());
  const [busca, setBusca] = useState('');
  const [modalAberto, setModalAberto] = useState(false);
  const [usuarioEditando, setUsuarioEditando] = useState<Usuario | null>(null);
  const [form, setForm] = useState<FormUsuario>(FORM_VAZIO);
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [usuarioParaExcluir, setUsuarioParaExcluir] = useState<Usuario | null>(
    null
  );
  const [toast, setToast] = useState<{
    open: boolean;
    message: string;
    color: 'success' | 'warning' | 'danger';
  }>({ open: false, message: '', color: 'success' });

  // Sempre que o estado "usuarios" mudar, salva automaticamente na memória persistente
  useEffect(() => {
    salvarUsuarios(usuarios);
  }, [usuarios]);

  useIonViewWillEnter(() => {
    setUsuarios(carregarUsuarios());
  });

  const abrirNovoUsuario = () => {
    setUsuarioEditando(null);
    setForm(FORM_VAZIO);
    setMostrarSenha(false);
    setModalAberto(true);
  };

  const abrirEdicao = (usuario: Usuario) => {
    setUsuarioEditando(usuario);
    setForm({
      nome: usuario.nome,
      email: usuario.email,
      telefone: usuario.telefone,
      nomePet: usuario.nomePet,
      especiePet: usuario.especiePet,
      senha: '',
    });
    setMostrarSenha(false);
    setModalAberto(true);
  };

  const atualizarCampo = <K extends keyof FormUsuario>(
    campo: K,
    valor: FormUsuario[K]
  ) => {
    setForm((prev) => ({ ...prev, [campo]: valor }));
  };

  const handleSalvar = (event: React.FormEvent) => {
    event.preventDefault();

    const nomeLimpo = form.nome.trim();
    const emailLimpo = form.email.trim().toLowerCase();
    const telefoneLimpo = form.telefone.trim();
    const petLimpo = form.nomePet.trim();
    const senhaLimpa = form.senha.trim();

    if (!nomeLimpo || !emailLimpo) {
      setToast({
        open: true,
        message: 'Preencha pelo menos nome e e-mail para salvar o cadastro.',
        color: 'warning',
      });
      return;
    }

    if (!emailLimpo.includes('@') || !emailLimpo.includes('.')) {
      setToast({
        open: true,
        message: 'Confira se o e-mail foi digitado direitinho.',
        color: 'warning',
      });
      return;
    }

    const emailJaExiste = usuarios.some(
      (u) =>
        u.email.toLowerCase() === emailLimpo && u.id !== usuarioEditando?.id
    );
    if (emailJaExiste) {
      setToast({
        open: true,
        message: 'Esse e-mail já está cadastrado por outro tutor.',
        color: 'warning',
      });
      return;
    }

    if (!usuarioEditando && senhaLimpa.length < 4) {
      setToast({
        open: true,
        message: 'Escolha uma senha com pelo menos 4 caracteres.',
        color: 'warning',
      });
      return;
    }

    if (usuarioEditando) {
      const atualizado: Usuario = {
        ...usuarioEditando,
        nome: nomeLimpo,
        email: emailLimpo,
        telefone: telefoneLimpo || 'Não informado',
        nomePet: petLimpo || 'Ainda sem nome',
        especiePet: form.especiePet,
        senha: senhaLimpa ? senhaLimpa : usuarioEditando.senha,
      };

      setUsuarios((prev) =>
        prev.map((u) => (u.id === usuarioEditando.id ? atualizado : u))
      );

      const logado = carregarUsuarioLogado();
      if (logado && logado.id === atualizado.id) {
        salvarUsuarioLogado(atualizado);
      }

      setToast({
        open: true,
        message: `Cadastro de ${nomeLimpo} atualizado com carinho!`,
        color: 'success',
      });
    } else {
      const novoUsuario: Usuario = {
        id: `usr-${Date.now()}`,
        nome: nomeLimpo,
        email: emailLimpo,
        telefone: telefoneLimpo || 'Não informado',
        nomePet: petLimpo || 'Ainda sem nome',
        especiePet: form.especiePet,
        senha: senhaLimpa,
        criadoEm: new Date().toLocaleDateString('pt-BR'),
      };

      setUsuarios((prev) => [novoUsuario, ...prev]);
      setToast({
        open: true,
        message: `Que alegria! ${nomeLimpo} agora faz parte da família Patinhas & Carinho.`,
        color: 'success',
      });
    }

    setModalAberto(false);
    setUsuarioEditando(null);
    setForm(FORM_VAZIO);
  };

  const confirmarExclusao = () => {
    if (!usuarioParaExcluir) return;

    setUsuarios((prev) =>
      prev.filter((u) => u.id !== usuarioParaExcluir.id)
    );

    const logado = carregarUsuarioLogado();
    if (logado && logado.id === usuarioParaExcluir.id) {
      limparUsuarioLogado();
    }

    setToast({
      open: true,
      message: `Cadastro de ${usuarioParaExcluir.nome} removido.`,
      color: 'success',
    });
    setUsuarioParaExcluir(null);
  };

  const restaurarExemplos = () => {
    setUsuarios(USUARIOS_INICIAIS);
    setBusca('');
    setToast({
      open: true,
      message: 'Cadastros iniciais restaurados.',
      color: 'success',
    });
  };

  const termo = busca.trim().toLowerCase();
  const usuariosFiltrados = usuarios.filter(
    (u) =>
      u.nome.toLowerCase().includes(termo) ||
      u.email.toLowerCase().includes(termo) ||
      u.nomePet.toLowerCase().includes(termo) ||
      u.especiePet.toLowerCase().includes(termo)
  );

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Cadastro de Usuários</IonTitle>
          <IonButtons slot="end">
            <IonButton
              fill="clear"
              onClick={restaurarExemplos}
              title="Restaurar cadastros iniciais"
              aria-label="Restaurar cadastros iniciais"
            >
              <IonIcon slot="icon-only" icon={refreshOutline} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="usuarios-content">
        <div className="page-container">
          {/* Boas-vindas humanizadas */}
          <div className="usuarios-hero">
            <div className="usuarios-hero-text">
              <span className="hero-pill">
                <IonIcon icon={peopleOutline} />
                Comunidade &amp; Memória Persistente
              </span>
              <h1>Nossos tutores e seus companheiros</h1>
              <p>
                Cadastre, edite ou consulte clientes aqui. Tudo é mantido com{' '}
                <strong>useState</strong> e salvo automaticamente no navegador —
                pode atualizar a página (F5) sem perder nada.
              </p>
            </div>
            <div className="usuarios-hero-actions">
              <IonChip className="stats-chip">
                <IonIcon icon={personOutline} />
                <IonLabel>
                  {usuarios.length}{' '}
                  {usuarios.length === 1 ? 'tutor cadastrado' : 'tutores cadastrados'}
                </IonLabel>
              </IonChip>
              <IonButton
                color="secondary"
                className="btn-novo-usuario"
                onClick={abrirNovoUsuario}
              >
                <IonIcon slot="start" icon={personAddOutline} />
                Novo cadastro
              </IonButton>
            </div>
          </div>

          <IonSearchbar
            className="pet-searchbar"
            value={busca}
            placeholder="Buscar por tutor, e-mail ou nome do pet..."
            onIonInput={(e) => setBusca(String(e.detail.value ?? ''))}
          />

          {usuariosFiltrados.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <IonIcon icon={pawOutline} />
              </div>
              <h3>Nenhum cadastro encontrado por aqui</h3>
              <p>
                {termo
                  ? 'Tente buscar por outro nome ou limpe o campo de pesquisa.'
                  : 'Que tal cadastrar o primeiro tutor e apresentar o pet dele?'}
              </p>
              {!termo && (
                <IonButton color="primary" onClick={abrirNovoUsuario}>
                  <IonIcon slot="start" icon={addOutline} />
                  Cadastrar agora
                </IonButton>
              )}
            </div>
          ) : (
            <div className="usuarios-grid">
              {usuariosFiltrados.map((usuario, indice) => (
                <IonCard key={usuario.id} className="usuario-card">
                  <IonCardContent>
                    <div className="usuario-card-top">
                      <div
                        className={`usuario-avatar ${
                          indice % 2 === 0 ? 'avatar-blue' : 'avatar-aqua'
                        }`}
                      >
                        {obterIniciais(usuario.nome)}
                      </div>
                      <div className="usuario-info">
                        <h2>{usuario.nome}</h2>
                        <span className="usuario-data">
                          Desde {usuario.criadoEm}
                        </span>
                      </div>
                    </div>

                    <div className="pet-tag">
                      <IonIcon icon={pawOutline} />
                      <span>
                        Pet: <strong>{usuario.nomePet}</strong>
                      </span>
                      <IonBadge color="secondary">{usuario.especiePet}</IonBadge>
                    </div>

                    <div className="usuario-contatos">
                      <p>
                        <IonIcon icon={mailOutline} />
                        <span>{usuario.email}</span>
                      </p>
                      <p>
                        <IonIcon icon={callOutline} />
                        <span>{usuario.telefone}</span>
                      </p>
                    </div>

                    <div className="usuario-acoes">
                      <IonButton
                        fill="outline"
                        color="primary"
                        size="small"
                        onClick={() => abrirEdicao(usuario)}
                      >
                        <IonIcon slot="start" icon={createOutline} />
                        Editar
                      </IonButton>
                      <IonButton
                        fill="clear"
                        color="danger"
                        size="small"
                        onClick={() => setUsuarioParaExcluir(usuario)}
                      >
                        <IonIcon slot="start" icon={trashOutline} />
                        Excluir
                      </IonButton>
                    </div>
                  </IonCardContent>
                </IonCard>
              ))}
            </div>
          )}
        </div>

        {/* Botão flutuante para facilitar no celular */}
        <IonFab slot="fixed" vertical="bottom" horizontal="end">
          <IonFabButton
            color="secondary"
            onClick={abrirNovoUsuario}
            aria-label="Novo cadastro de usuário"
          >
            <IonIcon icon={addOutline} />
          </IonFabButton>
        </IonFab>

        {/* Modal Criar / Editar Usuário */}
        <IonModal
          isOpen={modalAberto}
          onDidDismiss={() => setModalAberto(false)}
          className="pet-modal"
        >
          <IonHeader>
            <IonToolbar>
              <IonTitle>
                {usuarioEditando ? 'Editar cadastro' : 'Novo tutor & pet'}
              </IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={() => setModalAberto(false)}>
                  <IonIcon slot="icon-only" icon={closeOutline} />
                </IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>

          <IonContent className="modal-content">
            <p className="modal-intro">
              {usuarioEditando
                ? 'Atualize os dados abaixo com calma. Deixe a senha em branco se quiser manter a atual.'
                : 'Conte um pouquinho sobre você e seu melhor amigo para criarmos o seu perfil.'}
            </p>

            <form onSubmit={handleSalvar} className="pet-form">
              <IonItem className="pet-input-item" lines="none">
                <IonIcon slot="start" icon={personOutline} />
                <IonInput
                  label="Nome completo"
                  labelPlacement="floating"
                  placeholder="Ex: Maria Oliveira"
                  value={form.nome}
                  onIonInput={(e) =>
                    atualizarCampo('nome', String(e.detail.value ?? ''))
                  }
                />
              </IonItem>

              <IonItem className="pet-input-item" lines="none">
                <IonIcon slot="start" icon={mailOutline} />
                <IonInput
                  type="email"
                  label="E-mail"
                  labelPlacement="floating"
                  placeholder="maria@exemplo.com"
                  value={form.email}
                  onIonInput={(e) =>
                    atualizarCampo('email', String(e.detail.value ?? ''))
                  }
                />
              </IonItem>

              <IonItem className="pet-input-item" lines="none">
                <IonIcon slot="start" icon={callOutline} />
                <IonInput
                  type="tel"
                  label="Telefone / WhatsApp"
                  labelPlacement="floating"
                  placeholder="(11) 99999-9999"
                  value={form.telefone}
                  onIonInput={(e) =>
                    atualizarCampo('telefone', String(e.detail.value ?? ''))
                  }
                />
              </IonItem>

              <div className="form-row">
                <IonItem className="pet-input-item" lines="none">
                  <IonIcon slot="start" icon={pawOutline} />
                  <IonInput
                    label="Nome do pet"
                    labelPlacement="floating"
                    placeholder="Ex: Thor"
                    value={form.nomePet}
                    onIonInput={(e) =>
                      atualizarCampo('nomePet', String(e.detail.value ?? ''))
                    }
                  />
                </IonItem>

                <IonItem className="pet-input-item" lines="none">
                  <IonSelect
                    label="Espécie"
                    labelPlacement="floating"
                    value={form.especiePet}
                    onIonChange={(e) =>
                      atualizarCampo('especiePet', e.detail.value as EspeciePet)
                    }
                  >
                    {ESPECIES_PET.map((esp) => (
                      <IonSelectOption key={esp} value={esp}>
                        {esp}
                      </IonSelectOption>
                    ))}
                  </IonSelect>
                </IonItem>
              </div>

              <IonItem className="pet-input-item" lines="none">
                <IonIcon slot="start" icon={lockClosedOutline} />
                <IonInput
                  type={mostrarSenha ? 'text' : 'password'}
                  label={
                    usuarioEditando
                      ? 'Nova senha (opcional)'
                      : 'Senha para entrar na loja'
                  }
                  labelPlacement="floating"
                  value={form.senha}
                  onIonInput={(e) =>
                    atualizarCampo('senha', String(e.detail.value ?? ''))
                  }
                />
                <IonButton
                  fill="clear"
                  slot="end"
                  type="button"
                  onClick={() => setMostrarSenha((prev) => !prev)}
                  aria-label={mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'}
                >
                  <IonIcon
                    slot="icon-only"
                    icon={mostrarSenha ? eyeOffOutline : eyeOutline}
                  />
                </IonButton>
              </IonItem>

              <IonButton
                type="submit"
                expand="block"
                color="secondary"
                className="btn-submit-pet"
              >
                {usuarioEditando ? 'Salvar alterações' : 'Concluir cadastro'}
              </IonButton>
            </form>
          </IonContent>
        </IonModal>

        {/* Confirmação humanizada antes de excluir */}
        <IonAlert
          isOpen={!!usuarioParaExcluir}
          header="Remover cadastro?"
          message={
            usuarioParaExcluir
              ? `Tem certeza que deseja remover ${usuarioParaExcluir.nome} da lista de tutores? Essa ação não pode ser desfeita.`
              : ''
          }
          onDidDismiss={() => setUsuarioParaExcluir(null)}
          buttons={[
            { text: 'Manter cadastro', role: 'cancel' },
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
          duration={2800}
          position="bottom"
          onDidDismiss={() => setToast((prev) => ({ ...prev, open: false }))}
        />
      </IonContent>
    </IonPage>
  );
};

export default Usuarios;
