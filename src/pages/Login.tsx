import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonMenuButton,
  IonPage,
  IonSpinner,
  IonTitle,
  IonToast,
  IonToolbar,
} from '@ionic/react';
import {
  eyeOffOutline,
  eyeOutline,
  lockClosedOutline,
  logInOutline,
  mailOutline,
  pawOutline,
  personAddOutline,
} from 'ionicons/icons';
import { carregarUsuarios, salvarUsuarioLogado } from '../types/petshop';
import './Login.css';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [toast, setToast] = useState<{
    open: boolean;
    message: string;
    color: 'success' | 'warning' | 'danger';
  }>({ open: false, message: '', color: 'success' });

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const formValido = email.trim() !== '' && senha.trim() !== '';

  const handleLogin = (event: React.FormEvent) => {
    event.preventDefault();

    const emailLimpo = email.trim().toLowerCase();
    if (!emailLimpo.includes('@')) {
      setToast({
        open: true,
        message: 'Informe um e-mail válido para continuar.',
        color: 'warning',
      });
      return;
    }

    setCarregando(true);

    timerRef.current = setTimeout(() => {
      const usuarios = carregarUsuarios();
      const encontrado = usuarios.find(
        (u) => u.email.toLowerCase() === emailLimpo && u.senha === senha.trim()
      );

      setCarregando(false);

      if (!encontrado) {
        setToast({
          open: true,
          message:
            'Não encontramos esse e-mail e senha. Confira os dados ou crie seu cadastro.',
          color: 'danger',
        });
        return;
      }

      salvarUsuarioLogado(encontrado);
      setToast({
        open: true,
        message: `Que alegria te ver, ${encontrado.nome.split(' ')[0]}!`,
        color: 'success',
      });
      setSenha('');
      navigate('/produtos');
    }, 2000);
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Entrar</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="loader-content">
        <div className="loader-wrapper">
          <IonCard className="login-card">
            <IonCardHeader className="login-header">
              <div className="login-icon-badge">
                <IonIcon icon={pawOutline} />
              </div>
              <IonCardTitle className="login-title">
                Patinhas &amp; Carinho
              </IonCardTitle>
              <IonCardSubtitle className="login-subtitle">
                Entre para cuidar de quem deixa o seu dia mais feliz
              </IonCardSubtitle>
            </IonCardHeader>

            <IonCardContent>
              <form onSubmit={handleLogin} className="login-form">
                <IonItem className="login-item" lines="none">
                  <IonIcon
                    slot="start"
                    icon={mailOutline}
                    className="login-field-icon"
                  />
                  <IonInput
                    type="email"
                    label="E-mail"
                    labelPlacement="floating"
                    autocomplete="email"
                    value={email}
                    disabled={carregando}
                    onIonInput={(e) => setEmail(String(e.detail.value ?? ''))}
                  />
                </IonItem>

                <IonItem className="login-item" lines="none">
                  <IonIcon
                    slot="start"
                    icon={lockClosedOutline}
                    className="login-field-icon"
                  />
                  <IonInput
                    type={mostrarSenha ? 'text' : 'password'}
                    label="Senha"
                    labelPlacement="floating"
                    autocomplete="current-password"
                    value={senha}
                    disabled={carregando}
                    onIonInput={(e) => setSenha(String(e.detail.value ?? ''))}
                  />
                  <IonButton
                    fill="clear"
                    slot="end"
                    type="button"
                    disabled={carregando}
                    onClick={() => setMostrarSenha((prev) => !prev)}
                    aria-label={mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'}
                  >
                    <IonIcon
                      slot="icon-only"
                      icon={mostrarSenha ? eyeOffOutline : eyeOutline}
                      className="login-field-icon"
                    />
                  </IonButton>
                </IonItem>

                <IonButton
                  type="submit"
                  expand="block"
                  color="secondary"
                  className="login-button"
                  disabled={!formValido || carregando}
                >
                  <IonIcon slot="start" icon={logInOutline} />
                  Entrar na loja
                </IonButton>

                <div className="login-hint">
                  Acesso rápido para testar: <strong>ana@amigopet.com</strong> •
                  senha <strong>123456</strong>
                </div>

                <IonButton
                  fill="clear"
                  expand="block"
                  color="primary"
                  type="button"
                  className="login-signup-link"
                  onClick={() => navigate('/usuarios')}
                >
                  <IonIcon slot="start" icon={personAddOutline} />
                  Ainda não tem conta? Cadastre-se
                </IonButton>
              </form>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>

      {carregando && (
        <div className="loader-overlay" role="status" aria-live="polite">
          <div className="loader-box">
            <IonSpinner name="bubbles" className="loader-spinner" />
            <p className="loader-text">Preparando sua lojinha...</p>
            <span className="loader-subtext">Conferindo seus dados</span>
          </div>
        </div>
      )}

      <IonToast
        isOpen={toast.open}
        message={toast.message}
        color={toast.color}
        duration={2800}
        position="bottom"
        onDidDismiss={() => setToast((prev) => ({ ...prev, open: false }))}
      />
    </IonPage>
  );
};

export default Login;
