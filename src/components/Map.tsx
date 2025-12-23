"use client";

import { useEffect, useRef } from "react";

// window.kakao 타입 선언 (TS 에러 방지용)
declare global {
    interface Window {
        kakao: any;
    }
}

const BUS_STOPS = [
    {
        id: "back_gate",
        name: "후문",
        lat: 36.77295657767265,     // 여기에 실제 후문 위도
        lng: 126.9336157050416 ,    // 여기에 실제 후문 경도
    },
    {
        id: "hyangseol3",
        name: "향설3관",
        lat: 36.76821312090537,
        lng: 126.93529427998688,
    },
    {
        id: "hyangseol2",
        name: "향설2관",
        lat: 36.76864446490885,
        lng: 126.93313779512252,
    },
    {
        id: "library",
        name: "향설기념중앙도서관",
        lat: 36.76890462573308,
        lng: 126.93109904662182,
    },
    {
        id: "front_gate",
        name: "정문",
        lat: 36.76893883996002,
        lng: 126.92800762874113,
    },
];

export default function Map() {
    const mapRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        console.log("▶ Map useEffect 실행됨");
        console.log("▶ Kakao API KEY:", process.env.NEXT_PUBLIC_KAKAO_API_KEY);

        const loadKakaoMap = () => {
            if (!mapRef.current) {
            console.log("▶ mapRef.current 없음");
            return;
        }

        const { kakao } = window; // 여기서 kakao 가져옴
        console.log("▶ kakao 객체:", kakao);

        const center = new kakao.maps.LatLng(36.769974937985545, 126.93150691922152); // 순천향대 근처
        const options = {
            center,
            level: 4, // 줌 레벨
        };

        const map = new kakao.maps.Map(mapRef.current, options);

        // 정류장 버스 아이콘
        BUS_STOPS.forEach((stop) => {
            const position = new kakao.maps.LatLng(stop.lat, stop.lng);

            // 1) 아이콘 이미지 설정
            const imageSrc = "/icons/busstopblue.png";
            const imageSize = new kakao.maps.Size(32, 32); // 아이콘 크기
            const imageOption = {
                offset: new kakao.maps.Point(16, 32), // 아래 중앙이 기준점
            };

            const markerImage = new kakao.maps.MarkerImage(
                imageSrc,
                imageSize,
                imageOption
            );

            // 2) 마커 생성
            const marker = new kakao.maps.Marker({
                position,
                map,
                image: markerImage,
            });

            // 3) 정류장 이름 라벨
            // const label = new kakao.maps.CustomOverlay({
            //     position,
            //     yAnchor: 1.6, // 마커 위에 뜨도록
            //     content: `
            //         <div style="
            //             padding: 2px 6px;
            //             border-radius: 999px;
            //             background: rgba(15,23,42,0.9);
            //             border: 1px solid rgba(148,163,184,0.7);
            //             color: #e5e7eb;
            //             font-size: 11px;
            //             white-space: nowrap;
            //         ">
            //             ${stop.name}
            //         </div>
            //     `,
            // });

            // label.setMap(map);
        });
        

        // 지도에 마커 띄우기
        // const marker = new kakao.maps.Marker({
        //     position: center,
        // });
        // marker.setMap(map);
    };

    // 이미 로드된 경우
    if (window.kakao && window.kakao.maps) {
        console.log("▶ kakao.maps 이미 존재, 바로 load");
        window.kakao.maps.load(loadKakaoMap);
        return;
    }

    console.log("▶ kakao 스크립트 새로 추가");
    const script = document.createElement("script");
    script.src = `//dapi.kakao.com/v2/maps/sdk.js?appkey=${
        process.env.NEXT_PUBLIC_KAKAO_API_KEY
    }&autoload=false`;
    script.async = true;
    script.onload = () => {
        console.log("▶ kakao 스크립트 로드 완료");
        window.kakao.maps.load(loadKakaoMap);
    };
    script.onerror = () => {
        console.error("❌ 카카오맵 스크립트 로딩 실패");
    };

    document.head.appendChild(script);
    }, []);

    return (
        <div
        ref={mapRef}
        className="w-full h-[650px] rounded-xl border border-slate-800 bg-slate-900"
        />
    );
}
