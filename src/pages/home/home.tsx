import React from 'react';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/react';
import { useData } from '../../services/data';
import Loading from '../../components/loading/loading';

const Home: React.FC = () => {
  const { data, loading } = useData();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Inicio</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        {loading? <Loading /> : <div>Contenido de la página de inicio</div>}
      </IonContent>
    </IonPage>
  );
};

export default Home;