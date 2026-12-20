
import "./Loader.css";

export function Loader() {
    return (
        <main className="cat-demo">
            <div className="cat-scene">
                <svg
                    viewBox="0 0 420 245"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-label="Британская кошка играет с бабочкой"
                >
                    <defs>
                        <radialGradient id="fur" cx="35%" cy="25%" r="80%">
                            <stop offset="0%" stopColor="#D0D6DF" />
                            <stop offset="55%" stopColor="#9DA9B9" />
                            <stop offset="100%" stopColor="#657589" />
                        </radialGradient>

                        <radialGradient id="face" cx="40%" cy="25%" r="75%">
                            <stop offset="0%" stopColor="#E0E4E9" />
                            <stop offset="65%" stopColor="#AAB5C3" />
                            <stop offset="100%" stopColor="#7B899B" />
                        </radialGradient>

                        <linearGradient id="belly" x1="0" y1="0" x2="0.8" y2="1">
                            <stop offset="0%" stopColor="#D5DBE2" />
                            <stop offset="100%" stopColor="#8F9BAC" />
                        </linearGradient>

                        <linearGradient id="eye" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#F8D77A" />
                            <stop offset="100%" stopColor="#A87825" />
                        </linearGradient>

                        <radialGradient id="wingPink">
                            <stop offset="0%" stopColor="#FFE3DC" />
                            <stop offset="100%" stopColor="#E69BAF" />
                        </radialGradient>

                        <radialGradient id="wingPeach">
                            <stop offset="0%" stopColor="#FFF0C9" />
                            <stop offset="100%" stopColor="#EBAE79" />
                        </radialGradient>

                        <filter id="softShadow" x="-30%" y="-30%" width="160%" height="170%">
                            <feGaussianBlur stdDeviation="5" />
                        </filter>
                    </defs>

                    {/* Земля и тень */}
                    <ellipse
                        cx="177"
                        cy="213"
                        rx="112"
                        ry="9"
                        fill="#8794A5"
                        opacity=".19"
                        filter="url(#softShadow)"
                        className="cat-ground"
                    />

                    {/* Хвост */}
                    <g className="cat-tail">
                        <path
                            d="M92 151 C53 153 37 132 49 111 C59 94 83 105 77 120"
                            fill="none"
                            stroke="#718095"
                            strokeWidth="25"
                            strokeLinecap="round"
                        />
                        <path
                            d="M92 148 C58 149 45 130 53 114"
                            fill="none"
                            stroke="#AAB5C3"
                            strokeWidth="13"
                            strokeLinecap="round"
                            opacity=".6"
                        />
                    </g>

                    {/* Задняя лапа */}
                    <g className="cat-leg cat-leg-back">
                        <path
                            d="M112 163 C104 177 91 188 92 199 C94 207 111 208 124 202 L135 188"
                            fill="url(#fur)"
                            stroke="#718095"
                            strokeWidth="2"
                        />
                        <path
                            d="M92 199 Q105 192 124 202 Q126 210 108 212 L91 209 Q85 205 92 199Z"
                            fill="#AAB5C3"
                        />
                    </g>

                    {/* Вторая задняя лапа */}
                    <g className="cat-leg cat-leg-back-two">
                        <path
                            d="M164 167 C167 180 178 192 181 201 Q183 210 165 209 L148 205 L146 190"
                            fill="url(#fur)"
                            stroke="#718095"
                            strokeWidth="2"
                        />
                        <path
                            d="M148 201 Q166 195 181 203 Q183 211 166 213 L149 209Z"
                            fill="#B9C3CE"
                        />
                    </g>

                    {/* Основное тело */}
                    <g className="cat-body">
                        <ellipse
                            cx="139"
                            cy="145"
                            rx="78"
                            ry="48"
                            fill="url(#fur)"
                            stroke="#718095"
                            strokeWidth="1.5"
                        />

                        <ellipse
                            cx="154"
                            cy="168"
                            rx="48"
                            ry="21"
                            fill="url(#belly)"
                            opacity=".65"
                        />

                        {/* Фактура шерсти */}
                        <g
                            fill="none"
                            stroke="#E4E8ED"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            opacity=".3"
                        >
                            <path d="M75 133 Q79 125 85 122" />
                            <path d="M87 155 Q91 147 96 143" />
                            <path d="M101 171 Q108 164 113 161" />
                            <path d="M123 113 Q127 120 127 125" />
                            <path d="M145 107 Q150 114 149 119" />
                            <path d="M167 112 Q173 120 170 126" />
                            <path d="M190 128 Q195 135 190 141" />
                            <path d="M183 155 Q189 161 185 166" />
                            <path d="M145 183 Q150 178 156 178" />
                        </g>
                    </g>

                    {/* Передняя дальняя лапа */}
                    <g className="cat-leg cat-leg-front-two">
                        <path
                            d="M183 157 C193 170 200 184 211 193 Q220 202 230 194 L227 185 Q214 180 208 162"
                            fill="url(#fur)"
                            stroke="#718095"
                            strokeWidth="2"
                        />
                        <path
                            d="M212 190 Q224 182 233 192 Q238 201 224 204 L210 200Z"
                            fill="#B6C0CC"
                        />
                    </g>

                    {/* Передняя ближняя лапа */}
                    <g className="cat-leg cat-leg-front">
                        <path
                            d="M155 160 C152 176 148 187 143 196 Q140 207 153 208 L170 204 Q176 199 168 192 L174 167"
                            fill="url(#fur)"
                            stroke="#718095"
                            strokeWidth="2"
                        />
                        <path
                            d="M141 198 Q153 190 169 199 Q175 207 158 211 L143 209 Q137 206 141 198Z"
                            fill="#D0D7DF"
                        />
                    </g>

                    {/* Голова */}
                    <g className="cat-head">
                        {/* Уши */}
                        <path
                            d="M222 84 L219 47 Q219 39 227 45 L251 68Z"
                            fill="url(#fur)"
                            stroke="#748297"
                            strokeWidth="2"
                        />
                        <path
                            d="M286 69 L302 45 Q308 39 310 49 L309 88Z"
                            fill="url(#fur)"
                            stroke="#748297"
                            strokeWidth="2"
                        />

                        <path
                            d="M228 61 L226 51 L244 71Z"
                            fill="#D99EAC"
                            opacity=".85"
                        />
                        <path
                            d="M294 68 L305 51 L302 76Z"
                            fill="#D99EAC"
                            opacity=".85"
                        />

                        {/* Щёки */}
                        <ellipse
                            cx="267"
                            cy="112"
                            rx="53"
                            ry="48"
                            fill="url(#face)"
                            stroke="#748297"
                            strokeWidth="1.5"
                        />

                        {/* Объёмные щёчки */}
                        <ellipse cx="235" cy="126" rx="25" ry="22" fill="#C5CDD7" opacity=".65" />
                        <ellipse cx="296" cy="126" rx="25" ry="22" fill="#C5CDD7" opacity=".65" />

                        {/* Лоб и полоски шерсти */}
                        <path
                            d="M258 72 Q267 83 264 91 M267 69 Q274 81 270 90 M277 72 Q281 82 278 90"
                            stroke="#E7EBF0"
                            strokeWidth="2"
                            fill="none"
                            strokeLinecap="round"
                            opacity=".65"
                        />

                        {/* Глаза */}
                        <ellipse cx="246" cy="108" rx="10" ry="13" fill="url(#eye)" />
                        <ellipse cx="287" cy="108" rx="10" ry="13" fill="url(#eye)" />

                        <ellipse cx="247" cy="109" rx="4" ry="9" fill="#30343A" />
                        <ellipse cx="288" cy="109" rx="4" ry="9" fill="#30343A" />

                        <circle cx="244" cy="103" r="3" fill="white" />
                        <circle cx="285" cy="103" r="3" fill="white" />

                        {/* Мордочка */}
                        <ellipse cx="266" cy="134" rx="25" ry="17" fill="#D8DDE3" />
                        <ellipse cx="251" cy="134" rx="13" ry="10" fill="#E5E8EC" />
                        <ellipse cx="281" cy="134" rx="13" ry="10" fill="#E5E8EC" />

                        <path
                            d="M260 126 Q266 121 272 126 L266 132Z"
                            fill="#B97887"
                        />

                        <path
                            d="M266 132 Q261 141 254 137 M266 132 Q271 141 278 137"
                            fill="none"
                            stroke="#707C8A"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                        />

                        {/* Усы */}
                        <g
                            fill="none"
                            stroke="#737F8D"
                            strokeWidth="1.3"
                            strokeLinecap="round"
                            opacity=".8"
                        >
                            <path d="M247 131 L220 126 M246 137 L220 140 M249 142 L228 150" />
                            <path d="M285 131 L312 126 M286 137 L312 140 M283 142 L304 150" />
                        </g>

                        {/* Блики на шерсти */}
                        <path
                            d="M230 93 Q237 84 247 82 M294 87 Q301 89 305 98"
                            stroke="#F1F3F6"
                            strokeWidth="3"
                            fill="none"
                            strokeLinecap="round"
                            opacity=".5"
                        />
                    </g>

                    {/* Бабочка */}
                    <g className="cat-butterfly">
                        <g className="butterfly-wings">
                            <path
                                d="M354 69 C337 35 318 43 328 66 C313 82 335 96 353 77Z"
                                fill="url(#wingPink)"
                                stroke="#D58DA4"
                                strokeWidth="1.2"
                            />
                            <path
                                d="M357 69 C373 35 393 43 382 66 C398 82 376 96 358 77Z"
                                fill="url(#wingPeach)"
                                stroke="#D8A078"
                                strokeWidth="1.2"
                            />
                            <path
                                d="M354 68 Q342 53 333 55 M354 72 Q338 79 334 84 M358 68 Q371 53 382 55 M358 72 Q375 79 381 84"
                                fill="none"
                                stroke="#FFFFFF"
                                strokeWidth="1.1"
                                opacity=".7"
                            />
                        </g>

                        <path
                            d="M356 65 Q352 52 347 51 M359 65 Q363 52 368 51"
                            fill="none"
                            stroke="#8D7180"
                            strokeWidth="1.3"
                            strokeLinecap="round"
                        />
                        <ellipse
                            cx="356"
                            cy="73"
                            rx="2.5"
                            ry="10"
                            fill="#6E5D6C"
                        />
                    </g>
                </svg>
            </div>

            <p className="cat-caption">Котик ловит бабочку 🦋</p>
        </main>
    );
}
