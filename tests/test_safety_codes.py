"""Task 8.25 / Requirement 14.10: codes of value are masked whole (recall over precision); identifier fields stay intact."""
import pytest
from conftest import load

sf = load("alba_safety_codes", "backend/safety.py")

# (text, code that must not survive in any part)
CORPUS = [
    # limitation 50: alphanumeric, partial digit masking, next line
    ("Your promotion code ABCDE12345FGHIJ expires Friday", "ABCDE12345FGHIJ"),
    ("Your credit code: AB12-CD34-EF56-GH78", "AB12-CD34-EF56-GH78"),
    ("Gift card code\nQ7ZK 93MX 41PL 88TR\nEnjoy!", "Q7ZK 93MX 41PL 88TR"),
    ("Your voucher code is:\n\nWELCOME2024XYZ\n", "WELCOME2024XYZ"),
    ("Redeem code: 7H3K9P2M4Q", "7H3K9P2M4Q"),
    ("Claim code ZX81QW42 now", "ZX81QW42"),
    ("PIN:\n482913", "482913"),
    # English
    ("Use coupon SAVE20NOW at checkout", "SAVE20NOW"),
    ("Your verification code is 5T8R2Y", "5T8R2Y"),
    # Italian
    ("Il tuo codice promozionale è PROMO9X7Z2K1", "PROMO9X7Z2K1"),
    ("Codice regalo: GF-4821-QW93-LM07", "GF-4821-QW93-LM07"),
    ("Il tuo buono\nBU7788AA99CC", "BU7788AA99CC"),
    # Spanish
    ("Tu código de canje es CJ4455ZZ88", "CJ4455ZZ88"),
    ("Cupón de descuento: DESC2024AB", "DESC2024AB"),
    ("Tarjeta regalo, código\nTR12 AB34 CD56", "TR12 AB34 CD56"),
    # French
    ("Votre code promo : ETE2024PROMO77", "ETE2024PROMO77"),
    ("Carte cadeau, code d'activation 9KQ2-77LM-XX41", "9KQ2-77LM-XX41"),
    ("Votre bon d'achat\nBA99ZZ1234", "BA99ZZ1234"),
    # German
    ("Ihr Gutscheincode lautet GS7A9B3C2D", "GS7A9B3C2D"),
    ("Aktionscode: HERBST25AKTION", "HERBST25AKTION"),
    ("Ihr Einlösecode:\nEL55-KK90-ZZ12", "EL55-KK90-ZZ12"),
    # Portuguese
    ("O seu código de resgate é RG2024AB77", "RG2024AB77"),
    ("Cupom de desconto: DESC10OFF99", "DESC10OFF99"),
    ("Vale-presente, código\nVP11 22CC 33DD", "VP11 22CC 33DD"),
    # unlabeled, in free text
    ("Thanks for your order. Here you go: KJ4B-9XQ2-77PL-AA10 see you", "KJ4B-9XQ2-77PL-AA10"),
    ("Enjoy XXXX-XXXX-XXXX on us", "XXXX-XXXX-XXXX"),
    ("Mi ha scritto: usa 8GH2K9LM3Q77 per il bonus", "8GH2K9LM3Q77"),
]


@pytest.mark.parametrize("text,code", CORPUS)
def test_no_character_of_a_code_survives(text, code):
    out = sf.redact(text)
    assert sf.MASK in out
    assert code not in out
    compact = "".join(c for c in code if c.isalnum())
    # no run of 4 consecutive characters of the code remains readable
    for i in range(len(compact) - 3):
        assert compact[i:i + 4] not in "".join(c for c in out if c.isalnum()), out
    assert "ABCDE" + sf.MASK + "FGHIJ" not in out


def test_deep_masks_codes_in_every_text_field():
    o = {"items": [{"snippet": "voucher code: ZZ99YY88XX", "subject": "Your code\nAB12CD34EF"}]}
    out = sf.deep(o)
    assert "ZZ99YY88XX" not in str(out) and "AB12CD34EF" not in str(out)


@pytest.mark.parametrize("raw", [
    "Meeting at 10:30 in room 4", "version 1.2.3 build 20241124", "order code ABC", "Please send the report tomorrow morning",
    "See PROJ-1234 and ALBA-77 for details", "Hello <@U012ABCDEF> and <#C012ABCDE|general>",
])
def test_ordinary_text_stays(raw):
    assert sf.redact(raw) == raw


def test_identifier_fields_stay_unchanged():
    o = {
        "id": "18f3a2b4c5d6e7f8", "threadId": "18f3a2b4c5d6e7f8", "ts": "1718000000.123456", "thread_ts": "1718000000.123456",
        "channel": "C012AB3CDEF", "channel_id": "C012AB3CDEF", "key": "PROJ-1234", "issue": {"key": "PIN-4821", "id": "AB12CD34EF56"},
        "url": "https://mail.google.com/mail/u/0/#inbox/18f3a2b4c5d6e7f8", "permalink": "https://x.slack.com/archives/C012AB3CDEF/p1718000000123456",
        "ids": ["ABCD1234EF56", "XXXX-XXXX-XXXX"],
    }
    assert sf.deep(o) == o


def test_url_query_with_a_code_label_is_still_masked():
    out = sf.deep({"url": "https://shop.example/redeem?code=QW12ER34TY56"})
    assert "QW12ER34TY56" not in out["url"]


def test_tool_answers_keep_gmail_read_and_slack_channel_arguments():
    answer = {"messages": [{"id": "18f3a2b4c5d6e7f8", "threadId": "18f3a2b4c5d6e7f8", "url": "https://mail.google.com/mail/u/0/#all/18f3a2b4c5d6e7f8",
                            "snippet": "Your code: AB12CD34EF"}],
              "channels": [{"id": "C012AB3CDEF", "name": "general", "ts": "1718000000.000100", "text": "gift code ZQ88XY77WV"}]}
    out = sf.deep(answer)
    assert out["messages"][0]["id"] == "18f3a2b4c5d6e7f8" and out["messages"][0]["url"] == answer["messages"][0]["url"]
    assert out["channels"][0]["id"] == "C012AB3CDEF" and out["channels"][0]["ts"] == "1718000000.000100"
    assert "AB12CD34EF" not in out["messages"][0]["snippet"] and "ZQ88XY77WV" not in out["channels"][0]["text"]
