import './ReceptionMenu.css';

const courses = [
  {
    name: 'Entrées',
    dishes: [
      { name: 'Yakitori chicken skewers', description: '', dietary: 'NF, GF, DF, HALAL' },
      { name: 'Vietnamese beef vermicelli salad', description: 'With bean sprouts, mint, coriander and lemongrass dressing.', dietary: 'GF, DF, NF' },
    ],
  },
  {
    name: 'Mains',
    dishes: [
      { name: 'Sirloin steak', description: 'With creamy mash, wilted greens and red wine jus.', dietary: 'GF, NF' },
      { name: 'Chicken fillet', description: 'With chat potatoes, seasonal vegetables and creamy mushroom sauce.', dietary: 'GF, NF' },
    ],
  },
];

const drinks = [
  { name: 'Wines', options: ['Prosecco', 'Moscato', 'Shiraz'] },
  { name: 'Beers', options: ['Hahn Light', 'Tooheys Extra Dry', 'Great North S/C'] },
  { name: 'Other drinks', options: ['Hillbilly Ciders', 'Soft drinks'] },
];

export default function ReceptionMenu() {
  return (
    <section className="reception-menu-section section-shell" id="food-and-drinks" aria-labelledby="reception-menu-title" data-scroll-reveal>
      <div className="reception-menu-card">
        <header className="reception-menu-heading">
          <p className="eyebrow">At the reception</p>
          <h2 id="reception-menu-title">Food &amp; Drinks</h2>
          <p className="reception-menu-subtitle">Alternate-serve menu</p>
          <p>Entrées and mains will be served alternately to guests.</p>
        </header>

        <div className="reception-menu-courses">
          {courses.map(course => (
            <article className="reception-menu-course" key={course.name}>
              <h3>{course.name}</h3>
              <ul>
                {course.dishes.map(dish => (
                  <li key={dish.name}>
                    <h4>{dish.name}</h4>
                    {dish.description && <p>{dish.description}</p>}
                    <p className="reception-menu-dietary">{dish.dietary}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <dl className="reception-menu-key" aria-label="Dietary key">
          <div><dt>GF</dt><dd>Gluten-free</dd></div>
          <div><dt>DF</dt><dd>Dairy-free</dd></div>
          <div><dt>NF</dt><dd>Nut-free</dd></div>
        </dl>

        <div className="reception-menu-bar">
          <h3>From the Bar</h3>
          <p>Drinks will be available from the bar.</p>
          <div className="reception-menu-drinks">
            {drinks.map(category => (
              <div key={category.name}>
                <h4>{category.name}</h4>
                <ul>{category.options.map(option => <li key={option}>{option}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
