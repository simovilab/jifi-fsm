import { createMachine } from "xstate";
export const machine = createMachine(
  {
    id: "run",
    initial: "REQUESTED",
    states: {
      REQUESTED: {
        on: {
          validate_run: [
            {
              target: "VALIDATED",
              actions: [],
            },
          ],
          run_rejected: [
            {
              target: "CANCELED",
              actions: [],
            },
          ],
        },
      },
      VALIDATED: {
        on: {
          initialize_run: [
            {
              target: "INITIALIZED",
              actions: [],
            },
          ],
          run_rejected: [
            {
              target: "CANCELED",
              actions: [],
            },
          ],
        },
      },
      CANCELED: {
        type: "final",
      },
      INITIALIZED: {
        on: {
          run_confirmed_by_operator: [
            {
              target: "CONFIRMED",
              actions: [],
            },
          ],
          run_rejected: [
            {
              target: "CANCELED",
              actions: [],
            },
          ],
        },
      },
      CONFIRMED: {
        on: {
          run_tracking_started: [
            {
              target: "TRACKING",
              actions: [],
            },
          ],
          cancel_run: [
            {
              target: "CANCELED",
              actions: [],
            },
          ],
        },
      },
      TRACKING: {
        on: {
          run_started: [
            {
              target: "IN_PROGRESS",
              actions: [],
            },
          ],
          cancel_run: [
            {
              target: "CANCELED",
              actions: [],
            },
          ],
        },
      },
      IN_PROGRESS: {
        states: {
          VEHICLE_STOP_STATUS: {
            initial: "IN_TRANSIT_TO",
            states: {
              IN_TRANSIT_TO: {
                on: {
                  vehicle_approaching_stop: [
                    {
                      target: "INCOMING_AT",
                      actions: [],
                    },
                  ],
                },
              },
              INCOMING_AT: {
                on: {
                  vehicle_stopped_at_stop: [
                    {
                      target: "STOPPED_AT",
                      actions: [],
                    },
                  ],
                },
              },
              STOPPED_AT: {
                on: {
                  vehicle_departed_stop: [
                    {
                      target: "IN_TRANSIT_TO",
                      actions: [],
                    },
                  ],
                },
              },
            },
          },
          OCCUPANCY_STATUS: {
            initial: "MANY_SEATS_AVAILABLE",
            on: {
              occupancy_update: [
                { guard: "isEmpty", target: ".EMPTY" },
                {
                  guard: "hasManySeatsAvailable",
                  target: ".MANY_SEATS_AVAILABLE",
                },
                {
                  guard: "hasFewSeatsAvailable",
                  target: ".FEW_SEATS_AVAILABLE",
                },
                {
                  guard: "isStandingRoomOnly",
                  target: ".STANDING_ROOM_ONLY",
                },
                {
                  guard: "isCrushedStandingRoomOnly",
                  target: ".CRUSHED_STANDING_ROOM_ONLY",
                },
                { guard: "isFull", target: ".FULL" },
                {
                  guard: "isNotAcceptingPassengers",
                  target: ".NOT_ACCEPTING_PASSENGERS",
                },
                {
                  guard: "isNoDataAvailable",
                  target: ".NO_DATA_AVAILABLE",
                },
                {
                  guard: "isNotBoardable",
                  target: ".NOT_BOARDABLE",
                },
              ],
            },
            states: {
              EMPTY: {},
              MANY_SEATS_AVAILABLE: {},
              FEW_SEATS_AVAILABLE: {},
              STANDING_ROOM_ONLY: {},
              CRUSHED_STANDING_ROOM_ONLY: {},
              FULL: {},
              NOT_ACCEPTING_PASSENGERS: {},
              NO_DATA_AVAILABLE: {},
              NOT_BOARDABLE: {},
            },
          },
          CONGESTION_LEVEL: {
            initial: "UNKNOWN_CONGESTION_LEVEL",
            on: {
              congestion_update: [
                { guard: "hasSevereCongestion", target: ".SEVERE_CONGESTION" },
                { guard: "isCongestion", target: ".CONGESTION" },
                { guard: "isStopAndGo", target: ".STOP_AND_GO" },
                {
                  guard: "isRunningSmoothly",
                  target: ".RUNNING_SMOOTHLY",
                },
                {
                  guard: "isUnknownCongestionLevel",
                  target: ".UNKNOWN_CONGESTION_LEVEL",
                },
              ],
              congestion_telemetry_lost: [
                { target: ".UNKNOWN_CONGESTION_LEVEL", actions: [] },
              ],
            },
            states: {
              UNKNOWN_CONGESTION_LEVEL: {},
              RUNNING_SMOOTHLY: {},
              STOP_AND_GO: {},
              CONGESTION: {},
              SEVERE_CONGESTION: {},
            },
          },
          ADHERENCE_STATUS: {
            initial: "ON_TIME",
            on: {
              adherence_update: [
                { guard: "isEarly", target: ".EARLY" },
                { guard: "isOnTime", target: ".ON_TIME" },
                { guard: "isDelayed", target: ".DELAYED" },
              ],
            },
            states: {
              ON_TIME: {},
              EARLY: {},
              DELAYED: {},
            },
          },
        },
        on: {
          complete_run: [
            {
              target: "COMPLETED",
              actions: [],
            },
          ],
          interrupt_run: [
            {
              target: "INTERRUPTED",
              actions: [],
            },
          ],
          short_turn_run: [
            {
              target: "SHORT_TURNED",
              actions: [],
            },
          ],
          run_tracking_lost: [
            {
              target: "NO_SIGNAL",
              actions: [],
            },
          ],
        },
        type: "parallel",
      },
      COMPLETED: {
        type: "final",
      },
      INTERRUPTED: {
        type: "final",
      },
      SHORT_TURNED: {
        type: "final",
      },
      NO_SIGNAL: {
        on: {
          run_tracking_restored: [
            {
              target: "IN_PROGRESS",
              actions: [],
            },
          ],
          run_tracking_expired: [
            {
              target: "CANCELED",
              actions: [],
            },
          ],
        },
      },
    },
  },
  {
    actions: {},
    actors: {},
    guards: {
      isEmpty: ({ event }) => event.value === 0,
      hasManySeatsAvailable: ({ event }) => event.value === 1,
      hasFewSeatsAvailable: ({ event }) => event.value === 2,
      isStandingRoomOnly: ({ event }) => event.value === 3,
      isCrushedStandingRoomOnly: ({ event }) => event.value === 4,
      isFull: ({ event }) => event.value === 5,
      isNotAcceptingPassengers: ({ event }) => event.value === 6,
      isNoDataAvailable: ({ event }) => event.value === 7,
      isNotBoardable: ({ event }) => event.value === 8,
      isEarly: ({ event }) => event.value === "EARLY",
      isOnTime: ({ event }) => event.value === "ON_TIME",
      isDelayed: ({ event }) => event.value === "DELAYED",
      hasSevereCongestion: ({ event }) => event.value === "SEVERE_CONGESTION",
      isCongestion: ({ event }) => event.value === "CONGESTION",
      isStopAndGo: ({ event }) => event.value === "STOP_AND_GO",
      isRunningSmoothly: ({ event }) => event.value === "RUNNING_SMOOTHLY",
      isUnknownCongestionLevel: ({ event }) =>
        event.value === "UNKNOWN_CONGESTION_LEVEL",
    },
    delays: {},
  },
);
