import { useCallback, useEffect, useRef, useState } from "react";

export function useBroadcastStream(notifier: (info: ILiveAuctionStatus) => void)
  : [f_starting: boolean, f_streaming: boolean] {
  const [f_streaming, setStreaming] = useState<boolean>(false);
  const [f_starting, setStarting] = useState<boolean>(false);

  /// 中斷請求控制器，用於取消正在進行的請求。
  /// ref→(https://developer.mozilla.org/zh-TW/docs/Web/API/AbortController)
  const abortRef = useRef<AbortController>(null)

  const startDataStream = useCallback(async () => {
    try {
      setStarting(true);
      abortRef.current = new AbortController();
      const response = await fetch('/api/Broadcast/RequestLiveAuctionStream', {
        method: 'POST',
        signal: abortRef.current.signal,
      });

      setStarting(false);
      setStreaming(true);
      const reader = response.body!.getReader();
      const decoder = new TextDecoder();

      try {
        while (true) {
          const { done, value } = await reader.read();

          // 正常結束
          if (done) {
            console.log('stream end')
            abortRef.current = null;
            break;
          }

          const chunk = decoder.decode(value);
          console.debug('Received.chunk', chunk);

          // 最後一個 chunk === ']' 不處理。
          if (chunk === ']') continue;

          // chunk 解析 => IForecast ※只會有一訊息物件。
          const json = chunk.slice(1); // 解析出單元 JSON 字串。
          const info: ILiveAuctionStatus = JSON.parse(json);
          notifier(info); // 通知外部處理資料
        }
      }
      catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          console.debug('✅ Stream aborted by user', { err });
        } else {
          throw err;
        }
      }

      // SUCCESS: 正常結束串流
      setStreaming(false);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        console.debug('✅ Stream aborted', { err });
      } else {
        console.error('❌ startDataStream.ERROR', { err });
      }

      setStarting(false);
      setStreaming(false);
    }
  }, [notifier]);

  useEffect(() => {
    if (!abortRef.current)
      startDataStream()
        .then(() => console.log('startDataStream.DONE'))
        .catch(err => console.log('startDataStream.CATCH', { err }));

    return () => {
      if (abortRef.current) {
        //abortRef.current.abort('stream aborted in useEffect-return.'); // 正常中止串流
        abortRef.current.abort(new DOMException('stream aborted in useEffect-return.', 'AbortError')); // 正常中止串流
        abortRef.current = null;
      }
    }
  }, []);

  return [f_starting, f_streaming];
}

export function useBiddingEventStream(notifier: (info: IBiddingEvent) => void, args: object)
  : [f_starting: boolean, f_streaming: boolean] {
  const [f_streaming, setStreaming] = useState<boolean>(false);
  const [f_starting, setStarting] = useState<boolean>(false);

  /// 中斷請求控制器，用於取消正在進行的請求。
  /// ref→(https://developer.mozilla.org/zh-TW/docs/Web/API/AbortController)
  const abortRef = useRef<AbortController>(null)

  const startDataStream = useCallback(async () => {
    try {
      setStarting(true);
      abortRef.current = new AbortController();
      const response = await fetch('/api/Broadcast/RequestBiddingEventStream/0', {
        method: 'POST',
        signal: abortRef.current.signal,
      });

      setStarting(false);
      setStreaming(true);
      const reader = response.body!.getReader();
      const decoder = new TextDecoder();

      try {
        while (true) {
          const { done, value } = await reader.read();

          // 正常結束
          if (done) {
            console.log('stream end')
            abortRef.current = null;
            break;
          }

          const chunk = decoder.decode(value, { stream: true });
          console.debug('Received.chunk', chunk);

          // 最後一個 chunk === ']' 不處理。
          if (chunk === ']') continue;

          // 解析 ckunk → 正規化成 arrayJson ※可能有多個同時傳來事件。
          const arrayJson = (chunk.startsWith('[{')) ? chunk.concat(']')
            : (chunk.startsWith(',{')) ? '[' + chunk.slice(1) + ']'
              : '[]';

          const evnetList: IBiddingEvent[] = JSON.parse(arrayJson);
          evnetList.forEach(info => {
            notifier(info); // 通知外部處理資料
          });
        }
      }
      catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          console.debug('✅ Stream aborted by user', { err });
        } else {
          throw err;
        }
      }

      // SUCCESS: 正常結束串流
      setStreaming(false);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        console.debug('✅ Stream aborted', { err });
      } else {
        console.error('❌ startDataStream.ERROR', { err });
      }

      setStarting(false);
      setStreaming(false);
    }
  }, [notifier]);

  useEffect(() => {
    if (!abortRef.current)
      startDataStream()
        .then(() => console.log('startDataStream.DONE'))
        .catch(err => console.log('startDataStream.CATCH', { err }));

    return () => {
      if (abortRef.current) {
        //abortRef.current.abort('stream aborted in useEffect-return.'); // 正常中止串流
        abortRef.current.abort(new DOMException('stream aborted in useEffect-return.', 'AbortError')); // 正常中止串流
        abortRef.current = null;
      }
    }
  }, []);

  return [f_starting, f_streaming];
}
