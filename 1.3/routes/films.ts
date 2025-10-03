import express, { Request, Response } from "express";
import { Film } from "../types";
import { isNumber } from "../utils/type-guards";

const router = express.Router();

const films: Film[] = [
  {
    id: 1,
    title: "Inception",
    director: "Christopher Nolan",
    duration: 148,
    budget: 160,
    description: "Un voleur qui infiltre les rêves pour dérober des secrets.",
    imageUrl: "https://example.com/inception.jpg",
  },
  {
    id: 2,
    title: "Le Seigneur des Anneaux : La Communauté de l’Anneau",
    director: "Peter Jackson",
    duration: 178,
    budget: 93,
    description: "Un hobbit doit détruire l’Anneau unique.",
    imageUrl: "https://example.com/lotr1.jpg",
  },
  {
    id: 3,
    title: "Parasite",
    director: "Bong Joon-ho",
    duration: 132,
    budget: 11,
    description: "Une famille pauvre infiltre la maison d’une famille riche.",
    imageUrl: "https://example.com/parasite.jpg",
  },
];

router.get("/", (req: Request, res: Response) => {
  const minimumDuration = parseInt(req.query["minimum-duration"] as string);
  if (minimumDuration) {
    const filteredFilms: Film[] = films.filter(
      (film) => film.duration >= minimumDuration
    );
    return res.status(200).json(filteredFilms);
  }
  return res.status(200).json(films);
});

router.get("/:id", (req: Request, res: Response) => {
  const idFilm = parseInt(req.params.id);
  if (!isNumber(idFilm)) return res.status(404).send("Bad Request");
  const filmToShow = films.filter((film) => film.id === idFilm);
  return res.status(200).send(filmToShow);
});

router.post("/", (req: Request, res: Response) => {
  const body: Film = req.body;

  if ((body.budget && body.budget <= 0) || body.duration <= 0) {
    return res.status(404).json("Wrong minimum duration");
  }
  const newFilm: Film = {
    id: films.length + 1,
    title: body.title,
    director: body.director,
    duration: body.duration,
    budget: body.budget,
    description: body.description,
    imageUrl: body.imageUrl,
  };

  films.push(newFilm);

  return res.status(200).json(newFilm);
});

export default router;
