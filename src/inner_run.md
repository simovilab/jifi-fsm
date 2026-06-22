```mermaid
%% Generated with Stately Studio
stateDiagram-v2
  state "outer_inner_run_fsm" as outer_inner_run_fsm {
    [*] --> outer_inner_run_fsm.IN_PROGRESS
        state "IN_PROGRESS" as outer_inner_run_fsm.IN_PROGRESS {

                  state "VEHICLE_STOP_STATUS" as outer_inner_run_fsm.IN_PROGRESS.VEHICLE_STOP_STATUS {
                        [*] --> outer_inner_run_fsm.IN_PROGRESS.VEHICLE_STOP_STATUS.IN_TRANSIT_TO
                        IN_TRANSIT_TO --> INCOMING_AT : vehicle_approaching_stop
                        INCOMING_AT --> STOPPED_AT : vehicle_stopped_at_stop
                        STOPPED_AT --> IN_TRANSIT_TO : vehicle_departed_stop
                        state "IN_TRANSIT_TO" as outer_inner_run_fsm.IN_PROGRESS.VEHICLE_STOP_STATUS.IN_TRANSIT_TO
                        state "INCOMING_AT" as outer_inner_run_fsm.IN_PROGRESS.VEHICLE_STOP_STATUS.INCOMING_AT
                        state "STOPPED_AT" as outer_inner_run_fsm.IN_PROGRESS.VEHICLE_STOP_STATUS.STOPPED_AT
                  }
            --
                  state "OCCUPANCY_STATU1" as outer_inner_run_fsm.IN_PROGRESS.OCCUPANCY_STATUS {
                        [*] --> outer_inner_run_fsm.IN_PROGRESS.OCCUPANCY_STATUS.MANY_SEATS_AVAILABLE
                        EMPTY --> MANY_SEATS_AVAILABLE : occupancy_update\nif [isEmpty]
                        MANY_SEATS_AVAILABLE --> MANY_SEATS_AVAILABLE : occupancy_update\nif [hasManySeatsAvailable]
                        FEW_SEATS_AVAILABLE --> FEW_SEATS_AVAILABLE : occupancy_update\nif [hasFewSeatsAvailable]
                        STANDING_ROOM_ONLY --> STANDING_ROOM_ONLY : occupancy_update\nif [isStandingRoomOnly]
                        CRUSHED_STANDING_ROOM_ONLY --> CRUSHED_STANDING_ROOM_ONLY : occupancy_update\nif [isCrushedStandingRoomOnly]
                        FULL --> FULL : occupancy_update\nif [isFull]
                        NOT_ACCEPTING_PASSENGERS --> NOT_ACCEPTING_PASSENGERS : occupancy_update\nif [isNotAcceptingPassengers]
                        NO_DATA_AVAILABLE --> NO_DATA_AVAILABLE : occupancy_update\nif [isNoDataAvailable]
                        NOT_BOARDABLE --> NOT_BOARDABLE : occupancy_update\nif [isNotBoardable]
                        state "MANY_SEATS_AVAILABLE" as outer_inner_run_fsm.IN_PROGRESS.OCCUPANCY_STATUS.MANY_SEATS_AVAILABLE
                        state "EMPTY" as outer_inner_run_fsm.IN_PROGRESS.OCCUPANCY_STATUS.EMPTY
                        state "FEW_SEATS_AVAILABLE" as outer_inner_run_fsm.IN_PROGRESS.OCCUPANCY_STATUS.FEW_SEATS_AVAILABLE
                        state "STANDING_ROOM_ONLY" as outer_inner_run_fsm.IN_PROGRESS.OCCUPANCY_STATUS.STANDING_ROOM_ONLY
                        state "CRUSHED_STANDING_ROOM_ONLY" as outer_inner_run_fsm.IN_PROGRESS.OCCUPANCY_STATUS.CRUSHED_STANDING_ROOM_ONLY
                        state "FULL" as outer_inner_run_fsm.IN_PROGRESS.OCCUPANCY_STATUS.FULL
                        state "NOT_ACCEPTING_PASSENGERS" as outer_inner_run_fsm.IN_PROGRESS.OCCUPANCY_STATUS.NOT_ACCEPTING_PASSENGERS
                        state "NO_DATA_AVAILABLE" as outer_inner_run_fsm.IN_PROGRESS.OCCUPANCY_STATUS.NO_DATA_AVAILABLE
                        state "NOT_BOARDABLE" as outer_inner_run_fsm.IN_PROGRESS.OCCUPANCY_STATUS.NOT_BOARDABLE
                  }
            --
                  state "CONGESTION_LEVEL1" as outer_inner_run_fsm.IN_PROGRESS.CONGESTION_LEVEL {
                        [*] --> outer_inner_run_fsm.IN_PROGRESS.CONGESTION_LEVEL.UNKNOWN_CONGESTION_LEVEL
                        SEVERE_CONGESTION --> SEVERE_CONGESTION : congestion_update\nif [hasSevereCongestion]
                        CONGESTION --> CONGESTION : congestion_update\nif [isCongestion]
                        STOP_AND_GO --> STOP_AND_GO : congestion_update\nif [isStopAndGo]
                        RUNNING_SMOOTHLY --> RUNNING_SMOOTHLY : congestion_update\nif [isRunningSmoothly]
                        UNKNOWN_CONGESTION_LEVEL --> UNKNOWN_CONGESTION_LEVEL : congestion_update\nif [isUnknownCongestionLevel]
                        UNKNOWN_CONGESTION_LEVEL --> UNKNOWN_CONGESTION_LEVEL : congestion_telemetry_lost
                        state "UNKNOWN_CONGESTION_LEVEL" as outer_inner_run_fsm.IN_PROGRESS.CONGESTION_LEVEL.UNKNOWN_CONGESTION_LEVEL
                        state "RUNNING_SMOOTHLY" as outer_inner_run_fsm.IN_PROGRESS.CONGESTION_LEVEL.RUNNING_SMOOTHLY
                        state "STOP_AND_GO" as outer_inner_run_fsm.IN_PROGRESS.CONGESTION_LEVEL.STOP_AND_GO
                        state "CONGESTION" as outer_inner_run_fsm.IN_PROGRESS.CONGESTION_LEVEL.CONGESTION
                        state "SEVERE_CONGESTION" as outer_inner_run_fsm.IN_PROGRESS.CONGESTION_LEVEL.SEVERE_CONGESTION
                  }
            --
                  state "ADHERENCE_STATUS1" as outer_inner_run_fsm.IN_PROGRESS.ADHERENCE_STATUS {
                        [*] --> outer_inner_run_fsm.IN_PROGRESS.ADHERENCE_STATUS.ON_TIME
                        EARLY --> EARLY : adherence_update\nif [isEarly]
                        ON_TIME --> ON_TIME : adherence_update\nif [isOnTime]
                        DELAYED --> DELAYED : adherence_update\nif [isDelayed]
                        state "ON_TIME" as outer_inner_run_fsm.IN_PROGRESS.ADHERENCE_STATUS.ON_TIME
                        state "EARLY" as outer_inner_run_fsm.IN_PROGRESS.ADHERENCE_STATUS.EARLY
                        state "DELAYED" as outer_inner_run_fsm.IN_PROGRESS.ADHERENCE_STATUS.DELAYED
                  }
        }
  }
```
