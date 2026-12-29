# Dastak Express
A React delivery app for booking, tracking and dispatching parcels. ("Dastak" means a knock at the door.)

## Product Vision & USP
**Target users:** small online sellers and households sending parcels within one city.
**Why us, compared with large couriers such as TCS and DHL:** a focused, simple booking form; the delivery fee shown live before confirming; COD money visible to sellers and admins; and a delivery PIN so a parcel is only marked delivered when the receiver confirms it.

## Stack
React (Vite), react-router-dom, Context API + useReducer, Tailwind CSS. Database/Auth: **localStorage** (Option A).

## Setup
    npm install
    npm run dev

## Demo logins
| Role | Email | Password |
|---|---|---|
| Admin | admin@dastak.test | Admin@123 |
| Customer | ali@dastak.test | Customer@123 |

Sample tracking ID: TRK-482910

## Limitations
Data stays in one browser, so a tracking ID made on one device is not visible on another. Authentication is for demonstration only and is not secure.

## Screenshots
Add images of Home, Tracking, Customer Dashboard and Admin here.

## Live link
Add your Vercel or Netlify URL here.
