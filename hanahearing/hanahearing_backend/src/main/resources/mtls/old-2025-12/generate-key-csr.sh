# 신한은행 OpenAPI 사용을 위한 개인키 및 CSR 생성 Linux 쉘 스크립트

year="2026" # 발급 년도

# 개발서버용
openssl req -new -newkey rsa:2048 -nodes -keyout shinhanBankApiKey-dev.key -out "hanahearing-dev-${year}.csr" -subj '/C=KR/O=Hanahearing/CN=hanahearing-anos-api-client'

# 운영서버용
openssl req -new -newkey rsa:2048 -nodes -keyout shinhanBankApiKey-prod.key -out "hanahearing-prod-${year}.csr" -subj '/C=KR/O=Hanahearing/CN=hanahearing-anos-api-client'

# PKCS12 생성 (전달받은 crt 인증서 필요)
openssl pkcs12 -export -in "hanahearing-dev-${year}.crt" -inkey shinhanBankApiKey-dev.key -out "hanahearing-dev-${year}.p12" -name "hanahearing-dev-${year}"

openssl pkcs12 -export -in "hanahearing-prod-${year}.crt" -inkey shinhanBankApiKey-prod.key -out "hanahearing-prod-${year}.p12" -name "hanahearing-prod-${year}"



# 인증서 갱신
# 개인키는 resources/mtls/*.key

# 개발서버용
openssl req -new -key shinhanBankApiKey-dev.key -out "hanahearing-dev-${year}.csr" -subj '/C=KR/O=Hanahearing/CN=hanahearing-anos-api-client'

# 운영서버용
openssl req -new -key shinhanBankApiKey-prod.key -out "hanahearing-prod-${year}.csr" -subj '/C=KR/O=Hanahearing/CN=hanahearing-anos-api-client'
