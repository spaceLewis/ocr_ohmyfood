import Image from 'next/image';
import { notFound } from 'next/navigation';
import restaurantsData from '@/data/restaurants.json';
import RestaurantHeader from '@/components/RestaurantHeader/RestaurantHeader';
import MenuItem from '@/components/MenuItem/MenuItem';

export default async function RestaurantPage({ params }) {
  const {slug} = await params; // On récupère le slug du restaurant depuis les paramètres de l'URL.
  const restaurant = restaurantsData.restaurants.find( // On cherche le restaurant correspondant au slug.
    (restaurant) => restaurant.slug === slug
  );

  if (!restaurant) {
    notFound();
  }

  return (
    <>
      <div className="heroImage">
        <Image
          className="image"
          src={restaurant.image}
          alt={restaurant.name}
          fill
          priority
        />
      </div>
      <div className="mainWrapper">
        <div className="contentWrapper">
          <RestaurantHeader name={restaurant.name} />
          <div className="menu">
            <section>
              <h3 className="sectionTitle">ENTRÉES</h3>
              {restaurant.menu.entrées.map((item, index) => (
                <MenuItem key={index} index={index} item={item} />
              ))}
            </section>
            <section>
              <h3 className="sectionTitle">PLATS</h3>
              {restaurant.menu.plats.map((item, index) => (
                <MenuItem key={index} index={index} item={item} />
              ))}
            </section>
            <section>
              <h3 className="sectionTitle">DESSERTS</h3>
              {restaurant.menu.desserts.map((item, index) => (
                <MenuItem key={index} index={index} item={item} />
              ))}
            </section>
          </div>
          <button className="orderButton">Commander</button>
        </div>
      </div>
    </>
  );
} 