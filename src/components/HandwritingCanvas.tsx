"use client";

import { useRef, useEffect, useState, useCallback } from "react";

interface HandwritingCanvasProps {
  onSubmit: (imageData: string) => void;
}

// 漢字の手書き入力用キャンバスコンポーネント
export default function HandwritingCanvas({ onSubmit }: HandwritingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);

  // キャンバスの初期化
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // 高解像度ディスプレイ対応
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    // 白背景で初期化
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, rect.width, rect.height);

    // 薄いグリッド線を描画（書き取りガイド）
    ctx.strokeStyle = "#E5E7EB";
    ctx.lineWidth = 1;
    // 十字ガイド
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(rect.width / 2, 0);
    ctx.lineTo(rect.width / 2, rect.height);
    ctx.moveTo(0, rect.height / 2);
    ctx.lineTo(rect.width, rect.height / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // 描画設定
    ctx.strokeStyle = "#1F2937";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }, []);

  // 座標を取得するヘルパー関数
  const getPosition = useCallback(
    (e: React.TouchEvent | React.MouseEvent) => {
      const canvas = canvasRef.current;
      if (!canvas) return { x: 0, y: 0 };

      const rect = canvas.getBoundingClientRect();

      if ("touches" in e) {
        return {
          x: e.touches[0].clientX - rect.left,
          y: e.touches[0].clientY - rect.top,
        };
      }
      return {
        x: (e as React.MouseEvent).clientX - rect.left,
        y: (e as React.MouseEvent).clientY - rect.top,
      };
    },
    []
  );

  // 描画開始
  const startDrawing = useCallback(
    (e: React.TouchEvent | React.MouseEvent) => {
      e.preventDefault();
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!ctx) return;

      const pos = getPosition(e);
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
      setIsDrawing(true);
      setHasDrawn(true);
    },
    [getPosition]
  );

  // 描画中
  const draw = useCallback(
    (e: React.TouchEvent | React.MouseEvent) => {
      e.preventDefault();
      if (!isDrawing) return;

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!ctx) return;

      const pos = getPosition(e);
      ctx.strokeStyle = "#1F2937";
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    },
    [isDrawing, getPosition]
  );

  // 描画終了
  const stopDrawing = useCallback(() => {
    setIsDrawing(false);
  }, []);

  // キャンバスをクリア
  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx || !canvas) return;

    const rect = canvas.getBoundingClientRect();

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, rect.width, rect.height);

    // ガイド線を再描画
    ctx.strokeStyle = "#E5E7EB";
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(rect.width / 2, 0);
    ctx.lineTo(rect.width / 2, rect.height);
    ctx.moveTo(0, rect.height / 2);
    ctx.lineTo(rect.width, rect.height / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    setHasDrawn(false);
  }, []);

  // 回答を送信
  const handleSubmit = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const imageData = canvas.toDataURL("image/png");
    onSubmit(imageData);
  }, [onSubmit]);

  return (
    <div className="flex flex-col items-center gap-4">
      {/* 手書きエリア */}
      <div className="border-4 border-gray-300 rounded-2xl overflow-hidden bg-white shadow-inner">
        <canvas
          ref={canvasRef}
          className="block"
          style={{ width: "280px", height: "280px" }}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
        />
      </div>

      {/* ボタン */}
      <div className="flex gap-4">
        <button
          onClick={clearCanvas}
          className="px-8 py-4 text-xl font-bold rounded-2xl bg-gray-200 text-gray-700
                     active:bg-gray-300 transition-colors min-h-[60px]"
        >
          けす
        </button>
        <button
          onClick={handleSubmit}
          disabled={!hasDrawn}
          className="px-8 py-4 text-xl font-bold rounded-2xl bg-green-500 text-white
                     active:bg-green-600 transition-colors min-h-[60px]
                     disabled:bg-gray-300 disabled:text-gray-500"
        >
          かいとう
        </button>
      </div>
    </div>
  );
}
