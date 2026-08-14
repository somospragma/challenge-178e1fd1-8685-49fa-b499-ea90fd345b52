import React from 'react';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/react';
import { useData } from '../../services/data';
import Loading from '../../components/loading/loading';

const Portfolio: React.FC = () => {
  const { data, loading } = useData();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Cartera</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        {loading? <Loading /> : <div>Contenido de la página de cartera</div>}
      </IonContent>
    </IonPage>
  );
};

export default Portfolio;