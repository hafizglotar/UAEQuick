# Blog image plan

One photo per post, so no two posts share an image. Drop the source photos (JPG or PNG, landscape, at least 1600px wide) into `incoming-images/` named `{slug}.jpg`, then run:

```
node scripts/import-images.mjs incoming-images
```

The script resizes each photo to 1600px wide, converts it to AVIF in `public/blog/`, and updates the post's `image` field. Only posts with a matching file are changed.

Use photos licensed for commercial use without attribution (Unsplash, Pexels and Pixabay licences all qualify). Record the source page for each in `docs/image-credits.md`.

| Post | Subject to search for | File name |
|---|---|---|
| `/blog/ac-repair-cost-dubai` | technician checking split AC unit with gauges | `ac-repair-cost-dubai.jpg` |
| `/blog/handyman-cost-dubai` | handyman with tool belt fixing cabinet hinge | `handyman-cost-dubai.jpg` |
| `/blog/how-often-service-ac-dubai` | cleaning air conditioner filter | `how-often-service-ac-dubai.jpg` |
| `/blog/common-plumbing-problems-dubai-apartments` | plumber under kitchen sink with wrench | `common-plumbing-problems-dubai-apartments.jpg` |
| `/blog/deep-cleaning-checklist-dubai` | cleaner wiping kitchen cupboard interior | `deep-cleaning-checklist-dubai.jpg` |
| `/blog/ac-not-cooling-dubai-summer` | person adjusting AC remote in hot room | `ac-not-cooling-dubai-summer.jpg` |
| `/blog/cheap-home-cleaning-services-dubai` | cleaner with spray bottle and cloth living room | `cheap-home-cleaning-services-dubai.jpg` |
| `/blog/house-cleaning-services-dubai` | vacuuming carpet in bright apartment | `house-cleaning-services-dubai.jpg` |
| `/blog/interior-design-service-dubai` | interior designer with fabric and colour samples | `interior-design-service-dubai.jpg` |
| `/blog/car-towing-services-dubai` | tow truck loading car on road | `car-towing-services-dubai.jpg` |
| `/blog/swimming-pool-cleaning-dubai` | pool skimmer net cleaning villa pool | `swimming-pool-cleaning-dubai.jpg` |
| `/blog/best-ac-services-dubai` | outdoor AC condenser units on building wall | `best-ac-services-dubai.jpg` |
| `/blog/electrician-services-dubai` | electrician testing distribution board with meter | `electrician-services-dubai.jpg` |
| `/blog/cheap-handyman-services-dubai` | handyman assembling flat pack furniture | `cheap-handyman-services-dubai.jpg` |
| `/blog/home-deep-cleaning-dubai` | scrubbing bathroom tiles and grout | `home-deep-cleaning-dubai.jpg` |
| `/blog/how-to-choose-cleaning-service-dubai` | cleaning team arriving at door with equipment | `how-to-choose-cleaning-service-dubai.jpg` |
| `/blog/same-day-ac-repair-dubai-response-times-costs` | AC technician on ladder opening indoor unit | `same-day-ac-repair-dubai-response-times-costs.jpg` |
| `/blog/move-out-cleaning-checklist-ejari-handover-dubai` | empty apartment being cleaned, boxes gone | `move-out-cleaning-checklist-ejari-handover-dubai.jpg` |
| `/blog/how-same-day-home-service-works-dubai` | technician checking phone and van at building | `how-same-day-home-service-works-dubai.jpg` |
| `/blog/ac-leaking-water` | water dripping from indoor AC unit | `ac-leaking-water.jpg` |
| `/blog/no-hot-water` | electric water heater tank in bathroom | `no-hot-water.jpg` |
| `/blog/ceiling-leak-from-upstairs` | water stain and drip on ceiling | `ceiling-leak-from-upstairs.jpg` |
| `/blog/power-keeps-tripping` | hand resetting circuit breaker in panel | `power-keeps-tripping.jpg` |
| `/blog/electrician-cost-dubai` | electrician installing wall socket | `electrician-cost-dubai.jpg` |
| `/blog/deep-cleaning-cost-dubai` | cleaning oven interior with gloves | `deep-cleaning-cost-dubai.jpg` |
| `/blog/hourly-vs-deep-cleaning` | cleaner mopping floor with bucket | `hourly-vs-deep-cleaning.jpg` |
| `/blog/chiller-vs-split-ac` | rooftop chiller plant on apartment tower | `chiller-vs-split-ac.jpg` |
| `/blog/duct-cleaning-vs-ac-service` | ceiling air duct vent being cleaned | `duct-cleaning-vs-ac-service.jpg` |
| `/blog/repair-or-replace-ac` | old AC unit being removed from wall | `repair-or-replace-ac.jpg` |
| `/blog/moving-checklist-dubai` | packed moving boxes labelled in living room | `moving-checklist-dubai.jpg` |
| `/blog/move-in-permit-noc-dubai` | movers using building service lift with boxes | `move-in-permit-noc-dubai.jpg` |
| `/blog/movers-cost-dubai` | movers loading sofa into truck | `movers-cost-dubai.jpg` |
| `/blog/repaint-when-moving-out-dubai` | roller painting wall white in empty room | `repaint-when-moving-out-dubai.jpg` |
| `/blog/painting-cost-dubai` | painter with paint cans and colour chart | `painting-cost-dubai.jpg` |
| `/blog/pool-maintenance-cost-dubai` | pool pump and filter equipment room | `pool-maintenance-cost-dubai.jpg` |
| `/blog/same-day-vs-scheduled-maintenance` | calendar and phone booking home service | `same-day-vs-scheduled-maintenance.jpg` |
