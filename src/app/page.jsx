import Image from "next/image";
import {notFound} from 'next/navigation';
import styles from "./page.module.css";
import Steps from "@/components/Steps/Steps";
import RestaurantCard from "@/components/RestaurantCard/RestaurantCard";
import restaurantData from "@/data/restaurants.json"; // remplacer par restaurants-test-empty.json pour tester le cas où aucun restaurant n'est disponible

export default function Home() {
  const { restaurants } = restaurantData;
  console.log(restaurants);

  if (!restaurants || restaurants.length === 0) { // Si aucun restaurant n'est disponible, on affiche la page 404
    notFound();
  }

  return (
    <>
      <div className={styles.location}>
        <Image src="/icons/location.svg" alt="" width={16} height={16} />
        <span>Paris, Belleville</span>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Réservez le menu qui vous convient</h1>
          <p>Découvrez des restaurants d'exception, sélectionnés par nos soins.</p>
          <button className={styles.cta}>Explorer nos restaurants</button>
        </div>
      </section>

      <Steps />

      <section className={styles.restaurants}>
        <div className={styles.restaurantsContent}>
          <h2>Restaurants</h2>
          <div className={styles.restaurantGrid}>
            {restaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
