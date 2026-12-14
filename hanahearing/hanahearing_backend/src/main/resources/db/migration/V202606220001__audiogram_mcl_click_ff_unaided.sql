-- 오디오차트 전용 MCL 그래프·FF Unaided (어음검사 r_mcl/l_mcl과 무관)
ALTER TABLE audiogram
    ADD COLUMN IF NOT EXISTS r_mcl_click VARCHAR(255) NOT NULL DEFAULT ',,,,,,,,,,',
    ADD COLUMN IF NOT EXISTS l_mcl_click VARCHAR(255) NOT NULL DEFAULT ',,,,,,,,,,',
    ADD COLUMN IF NOT EXISTS r_ff_unaided VARCHAR(255) NOT NULL DEFAULT ',,,,,,,,,,';
