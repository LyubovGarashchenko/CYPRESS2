//import seats from "../../fixtures/seats.json";
import selector from "../../fixtures/selectors";

beforeEach(() => {
  let movieTitle = "Сталкер(1979)";
  cy.visit("http://qamid.tmweb.ru/admin");
});
describe("Бронирование фильма из админки", () => {
  it("Autorisation", () => {
    cy.login("qamid@qamid.ru", "qamid");
    cy.contains("Администраторррская").should("be.visible").true;
    cy.get("Сталкер(1979)").should("be.visible").true;
    cy.visit("http://qamid.tmweb.ru");
    // 3. Выполняем UI-поиск фильма по названию, полученному из бэкенда
    cy.get(".movie__title").type(movieTitle);
    cy.get(".movie-seances__time[href='#'][data-seance-id='217']")
      .contains("13:00")
      .should("be.visible")
      .click();

    // 4. Выполняем бронирование в UI
    // cy.get(".book-ticket-btn").click();
    // cy.get(".hall-seat.available").first().click(); // Выбираем первое доступное место
    // cy.get(".confirm-booking-btn").click();

    // // 5. Проверяем успешность бронирования
    // cy.get(".success-message")
    //   .should("be.visible")
    //   .and("contain", "Билет успешно забронирован");
  });
});

// describe("Бронирование фильма через UI по данным из админки", () => {

//   before(() => {
//     // 1. Получаем список доступных фильмов/сеансов через API админки
//     cy.request({
//       method: "GET",
//       url: "http://qamid.tmweb.ru/admin", // Укажите URL вашей админки
//       headers: {
//         Authorization: "Bearer ваш_токен_авторизации",
//       },
//     }).then((response) => {
//       expect(response.status).to.eq(200);
//       // Берем первый доступный фильм из ответа админки
//       movieTitle = response.body[0].name;
//     });
//   });

//   it("Авторизуется на сайте и бронирует полученный фильм", () => {
//     // 2. Открываем клиентскую часть приложения
//     cy.visit("http://qamid.tmweb.ru/admin");

//     // 3. Выполняем UI-поиск фильма по названию, полученному из бэкенда
//     cy.get(".search-input").type(movieTitle);
//     cy.get(".movie-card").contains(movieTitle).should("be.visible").click();

//     // 4. Выполняем бронирование в UI
//     cy.get(".book-ticket-btn").click();
//     cy.get(".hall-seat.available").first().click(); // Выбираем первое доступное место
//     cy.get(".confirm-booking-btn").click();

//     // 5. Проверяем успешность бронирования
//     cy.get(".success-message")
//       .should("be.visible")
//       .and("contain", "Билет успешно забронирован");
//   });
// });
