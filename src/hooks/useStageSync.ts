import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { getApplication } from "../server/applications.server";
import { STAGE_ROUTE_MAP, type ApplicationStage } from "../lib/stage";

export function useStageSync(entryStages: ApplicationStage[], waitingStage?: ApplicationStage) {
  const navigate = useNavigate();
  const [app, setApp] = useState<any>(null);
  const [waiting, setWaiting] = useState(false);
  const [rejected, setRejected] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = localStorage.getItem("cbe-app-id");
    const secret = localStorage.getItem("cbe-app-secret");
    if (!id || !secret) {
      navigate({ to: "/apply" });
      return;
    }

    let cancelled = false;
    const poll = async () => {
      try {
        const record = await getApplication({ data: { id, secret } });
        if (cancelled) return;
        setApp(record);
        setLoading(false);

        const stage = record.current_stage as ApplicationStage;
        if (entryStages.includes(stage)) {
          setWaiting(false);
          setRejected(Boolean(record.rejection_message_en));
        } else if (waitingStage && stage === waitingStage) {
          setWaiting(true);
        } else if (STAGE_ROUTE_MAP[stage]) {
          navigate({ to: STAGE_ROUTE_MAP[stage] });
        }
      } catch {
        if (!cancelled) setLoading(false);
      }
    };

    poll();
    const timer = setInterval(poll, 1500);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [navigate]);

  return { app, waiting, setWaiting, rejected, loading };
}