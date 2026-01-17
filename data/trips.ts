export type Trip = {
  id: number
  from: string
  to: string
  start: string
  end: string
  coords: [number, number][]
}

export const trips: Trip[] = [
  {
    id: 1,
    from: "Ahmedabad, India",
    to: "Dubai, UAE",
    start: "2019-05",
    end: "2019-05",
    coords: [
      [72.5714, 23.0225],
      [55.2708, 25.2048],
    ],
  },
  {
    id: 2,
    from: "Dubai, UAE",
    to: "Mecca, Saudi Arabia",
    start: "2019-06",
    end: "2019-06",
    coords: [
      [55.2708, 25.2048],
      [39.8579, 21.3891],
    ],
  },
  {
    id: 3,
    from: "Mecca, Saudi Arabia",
    to: "Ahmedabad, India",
    start: "2019-07",
    end: "2019-07",
    coords: [
      [39.8579, 21.3891],
      [72.5714, 23.0225],
    ],
  },
  {
    id: 4,
    from: "Ahmedabad, India",
    to: "Krabi, Thailand",
    start: "2024-07",
    end: "2024-07",
    coords: [
      [72.5714, 23.0225],
      [98.9063, 8.0863],
    ],
  },
  {
    id: 5,
    from: "Krabi, Thailand",
    to: "Phuket, Thailand",
    start: "2024-07",
    end: "2024-07",
    coords: [
      [98.9063, 8.0863],
      [98.3936, 7.8804],
    ],
  },
  {
    id: 6,
    from: "Phuket, Thailand",
    to: "Ahmedabad, India",
    start: "2024-07",
    end: "2024-07",
    coords: [
      [98.3936, 7.8804],
      [72.5714, 23.0225],
    ],
  },
]
