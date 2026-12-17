import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  IonButton,
  IonContent,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonMenu,
  IonMenuToggle,
  IonNote,
} from '@ionic/react';
import {
  logInOutline,
  logInSharp,
  logOutOutline,
  pawOutline,
  peopleOutline,
  peopleSharp,
  storefrontOutline,
  storefrontSharp,
} from 'ionicons/icons';
import {
  AUTH_EVENT,
  carregarUsuarioLogado,
  limparUsuarioLogado,
  Usuario,
} from '../types/petshop';
import './Menu.css';

interface AppPage {
  url: string;
  iosIcon: string;
  mdIcon: string;
  title: string;
}

const appPages: AppPage[] = [
  {
    title: 'Loja & Produtos',
    url: '/produtos',
    iosIcon: storefrontOutline,
    mdIcon: storefrontSharp,
  },
  {
    title: 'Cadastro de Usuários',
    url: '/usuarios',
    iosIcon: peopleOutline,
    mdIcon: peopleSharp,
  },
  {
    title: 'Entrar (Login)',
    url: '/login',
    iosIcon: logInOutline,
    mdIcon: logInSharp,
  },
];

const Menu: React.FC = () => {
  const location = useLocation();
  const [usuarioLogado, setUsuarioLogado] = useState<Usuario | null>(() =>
    carregarUsuarioLogado()
  );

  useEffect(() => {
    const sincronizarSessao = () => {
      setUsuarioLogado(carregarUsuarioLogado());
    };
    window.addEventListener(AUTH_EVENT, sincronizarSessao);
    return () => window.removeEventListener(AUTH_EVENT, sincronizarSessao);
  }, []);

  return (
    <IonMenu contentId="main" type="overlay">
      <IonContent className="pet-menu-content">
        <IonList id="pet-menu-list" lines="none">
          <div className="menu-brand">
            <div className="menu-brand-icon">
              <IonIcon icon={pawOutline} />
            </div>
            <div>
              <IonListHeader className="menu-brand-title">
                Patinhas &amp; Carinho
              </IonListHeader>
              <IonNote className="menu-brand-subtitle">
                Cuidado pro seu pet todos os dias
              </IonNote>
            </div>
          </div>

          {usuarioLogado && (
            <div className="menu-user-box">
              <p className="menu-user-name">
                Olá, {usuarioLogado.nome.split(' ')[0]}!
              </p>
              <span className="menu-user-pet">
                Tutor(a) de {usuarioLogado.nomePet}
              </span>
              <IonButton
                fill="clear"
                size="small"
                color="medium"
                className="menu-logout-btn"
                onClick={limparUsuarioLogado}
              >
                <IonIcon slot="start" icon={logOutOutline} />
                Sair
              </IonButton>
            </div>
          )}

          {appPages.map((appPage) => (
            <IonMenuToggle key={appPage.url} autoHide={false}>
              <IonItem
                className={
                  location.pathname === appPage.url ? 'selected' : ''
                }
                routerLink={appPage.url}
                routerDirection="none"
                detail={false}
              >
                <IonIcon
                  slot="start"
                  ios={appPage.iosIcon}
                  md={appPage.mdIcon}
                />
                <IonLabel>{appPage.title}</IonLabel>
              </IonItem>
            </IonMenuToggle>
          ))}
        </IonList>
      </IonContent>
    </IonMenu>
  );
};

export default Menu;
