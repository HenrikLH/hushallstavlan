#!/bin/bash
# Slår på notiser till telefonerna (Web Push) i väggdatorns tjänst. Kör som vanlig användare på väggdatorn:
#   bash kiosk/notiser.sh
# Installerar python3-cryptography (frågar efter lösenord), kopierar den nya ljussensor.py och startar om tjänsten.
# Den gamla filen sparas som ~/.local/bin/ljussensor.py.fore-notiser så att du kan backa.
set -e
cd "$(dirname "$0")"
python3 -c 'import cryptography' 2>/dev/null || sudo apt-get install -y python3-cryptography
python3 -c 'import cryptography' || { echo "python3-cryptography saknas fortfarande"; exit 1; }
mkdir -p "$HOME/.local/bin"
[ -f "$HOME/.local/bin/ljussensor.py" ] && cp "$HOME/.local/bin/ljussensor.py" "$HOME/.local/bin/ljussensor.py.fore-notiser"
cp ljussensor.py "$HOME/.local/bin/ljussensor.py"
systemctl --user restart ljussensor
sleep 2
curl -s -H 'Origin: https://henriklh.github.io' http://127.0.0.1:8777/ha/push | grep -q nyckel && echo "Klart. Slå på notiser i appen: Inställningar → Hemmet → Notiser." || echo "Tjänsten svarar inte på /ha/push än. Se: journalctl --user -u ljussensor -n 30"
