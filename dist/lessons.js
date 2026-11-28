export const lessons = [
  {
    id: 'list-slice', group: '복합자료형', title: '리스트에서 필요한 값 꺼내기', topic: '리스트 · 인덱스 · 슬라이싱', pages: '복합자료형 p.2–3', time: 8,
    concept: '리스트는 순서가 있는 자료형입니다. 인덱스는 0부터 시작하고, 슬라이스의 끝 위치는 결과에 포함되지 않습니다.',
    conceptDetails: ['scores[0]은 첫 값, scores[-1]은 마지막 값입니다. 음수 인덱스는 뒤에서부터 셉니다.', 'scores[start:end]는 start부터 end 직전까지 새 리스트로 꺼냅니다.', '짝수 길이의 가운데 두 값은 len(scores) // 2 - 1과 len(scores) // 2 위치에 있습니다.'],
    conceptExample: 'a = [10, 20, 30, 40]\na[-1]       # 40\na[1:3]      # [20, 30]',
    task: '점수 목록에서 첫 번째, 마지막, 가운데 두 점수를 순서대로 담은 리스트를 반환하는 함수를 작성하세요. 입력 리스트의 길이는 4 이상인 짝수입니다.',
    example: 'pick_scores([10, 20, 30, 40, 50, 60])  →  [10, 60, 30, 40]',
    starter: 'def pick_scores(scores):\n    # 인덱스와 슬라이싱을 사용해 보세요.\n    pass\n',
    hints: ['마지막 원소는 scores[-1]입니다.', '가운데 시작 위치는 len(scores) // 2 - 1입니다.'],
    solution: `def pick_scores(scores):
    mid = len(scores) // 2
    return [scores[0], scores[-1]] + scores[mid - 1:mid + 1]`,
    walkthrough: ['len(scores) // 2로 가운데 오른쪽 값의 위치를 구합니다.', 'mid - 1부터 mid + 1 직전까지 슬라이스하면 가운데 두 값이 나옵니다.', '첫 값과 마지막 값을 담은 리스트에 슬라이스 결과를 이어 붙입니다.'],
    checks: [
      ['기본 입력', 'assert pick_scores([10, 20, 30, 40, 50, 60]) == [10, 60, 30, 40]'],
      ['원소 4개', 'assert pick_scores([3, 7, 9, 12]) == [3, 12, 7, 9]'],
      ['중복 값', 'assert pick_scores([5, 5, 5, 5]) == [5, 5, 5, 5]']
    ]
  },
  {
    id: 'list-methods', group: '복합자료형', title: '리스트를 수정하기', topic: 'append · insert · pop · sort', pages: '복합자료형 p.4–9', time: 10,
    concept: '리스트 메서드는 원본을 직접 바꾸는 경우가 많습니다. append는 끝에 추가하고, pop은 꺼내면서 삭제합니다.',
    conceptDetails: ['append(value)는 리스트 끝에 값을 추가합니다. sort()는 리스트 자체를 오름차순으로 정렬합니다.', 'pop(index)는 해당 위치의 값을 꺼내며 삭제합니다. 정렬한 뒤 pop(0)을 하면 최솟값 하나가 빠집니다.', '원본을 보존해야 한다면 copy()로 새 리스트를 만든 뒤 수정하세요. sort()의 반환값은 정렬된 리스트가 아니라 None입니다.'],
    conceptExample: 'a = [30, 10]\nb = a.copy()\nb.append(20)\nb.sort()     # b == [10, 20, 30], a는 그대로',
    task: '점수 리스트의 복사본을 만들어 새 점수를 끝에 추가하고, 가장 작은 점수 하나를 제거한 뒤 오름차순으로 정렬해 반환하세요. 원본 리스트는 바꾸지 마세요.',
    example: 'update_scores([70, 90, 80], 85)  →  [80, 85, 90]',
    starter: 'def update_scores(scores, new_score):\n    # 원본을 복사한 뒤 수정하세요.\n    pass\n',
    hints: ['scores.copy()로 새 리스트를 만들 수 있습니다.', '정렬 후 pop(0)을 사용해 가장 작은 값을 제거할 수 있습니다.'],
    solution: `def update_scores(scores, new_score):
    updated = scores.copy()
    updated.append(new_score)
    updated.sort()
    updated.pop(0)
    return updated`,
    walkthrough: ['copy()로 입력 리스트를 보존합니다.', '새 점수를 추가하고 정렬해 가장 작은 값이 0번 위치에 오게 합니다.', 'pop(0)으로 최솟값 하나를 제거한 뒤 결과를 반환합니다.'],
    checks: [
      ['기본 입력', 'assert update_scores([70, 90, 80], 85) == [80, 85, 90]'],
      ['중복 최솟값', 'assert update_scores([10, 10, 30], 20) == [10, 20, 30]'],
      ['원본 유지', 'a = [40, 20]; result = update_scores(a, 30); assert a == [40, 20] and result == [30, 40]']
    ]
  },
  {
    id: 'tuple', group: '복합자료형', title: '튜플로 좌표 표현하기', topic: '튜플 · 불변성', pages: '복합자료형 p.10', time: 7,
    concept: '튜플은 순서가 있지만 생성한 뒤 원소를 바꿀 수 없습니다. 좌표처럼 하나의 묶음으로 유지할 값에 알맞습니다.',
    conceptDetails: ['튜플의 값은 인덱스로 읽을 수 있지만 point[0] = 3처럼 대입할 수 없습니다.', 'x, y = point로 각 값을 한 번에 꺼내는 것을 언패킹이라고 합니다.', '좌표를 이동하려면 기존 튜플을 수정하는 대신 계산 결과로 새 튜플을 만듭니다.'],
    conceptExample: 'point = (2, 3)\nx, y = point\nnext_point = (x + 4, y - 1)  # (6, 2)',
    task: '좌표 (x, y)를 받아 오른쪽으로 dx, 위로 dy만큼 이동한 새 좌표 튜플을 반환하세요. 원래 좌표를 수정하려 하지 마세요.',
    example: 'move_point((2, 3), 4, -1)  →  (6, 2)',
    starter: 'def move_point(point, dx, dy):\n    # 새 튜플을 만들어 반환하세요.\n    pass\n',
    hints: ['x, y = point처럼 두 값을 풀어낼 수 있습니다.', '결과는 리스트가 아닌 (새 x, 새 y) 튜플이어야 합니다.'],
    solution: `def move_point(point, dx, dy):
    x, y = point
    return (x + dx, y + dy)`,
    walkthrough: ['x와 y를 언패킹해 현재 좌표를 읽습니다.', '이동량 dx, dy를 각각 더해 새 튜플을 반환합니다. 원래 point는 그대로 남습니다.'],
    checks: [
      ['기본 이동', 'assert move_point((2, 3), 4, -1) == (6, 2)'],
      ['음수 좌표', 'assert move_point((-5, 0), 2, 3) == (-3, 3)'],
      ['반환형', 'assert type(move_point((0, 0), 1, 1)) is tuple']
    ]
  },
  {
    id: 'dictionary', group: '복합자료형', title: '딕셔너리에서 점수 찾기', topic: '키와 값 · get · in', pages: '복합자료형 p.11–16', time: 9,
    concept: '딕셔너리는 키로 값을 찾습니다. 없는 키를 대괄호로 조회하면 오류가 나지만 get은 기본값을 줄 수 있습니다.',
    conceptDetails: ['딕셔너리의 키는 중복될 수 없고, scores[subject]는 해당 키의 값을 읽습니다.', '키가 없을 때 scores[subject]는 KeyError를 내지만 scores.get(subject, 0)은 0을 돌려줍니다.', 'subject in scores는 값이 아닌 키가 들어 있는지 검사합니다.'],
    conceptExample: "scores = {'math': 95}\nscores.get('math', 0)     # 95\nscores.get('science', 0)  # 0",
    task: '과목별 점수 딕셔너리와 과목 이름을 받아 점수가 있으면 그 값을, 없으면 0을 반환하세요. 원본 딕셔너리는 바꾸지 마세요.',
    example: "find_score({'math': 95}, 'english')  →  0",
    starter: 'def find_score(scores, subject):\n    # get()의 기본값을 활용해 보세요.\n    pass\n',
    hints: ['scores.get(subject, 0)을 사용해 보세요.'],
    solution: `def find_score(scores, subject):
    return scores.get(subject, 0)`,
    walkthrough: ['get()의 첫 인자는 찾을 키, 두 번째 인자는 키가 없을 때 반환할 기본값입니다.', '조회만 하므로 입력 딕셔너리는 수정되지 않습니다.'],
    checks: [
      ['있는 키', "assert find_score({'math': 95, 'english': 87}, 'math') == 95"],
      ['없는 키', "assert find_score({'math': 95}, 'science') == 0"],
      ['0점도 값', "assert find_score({'math': 0}, 'math') == 0"]
    ]
  },
  {
    id: 'set', group: '복합자료형', title: '집합으로 공통 원소 찾기', topic: '집합 · 교집합 · 중복 제거', pages: '복합자료형 p.17–21', time: 9,
    concept: '집합은 중복을 제거하고 순서를 보장하지 않습니다. 두 집합의 공통 원소는 & 또는 intersection으로 구합니다.',
    conceptDetails: ['set(first)는 중복 이름을 한 번만 남깁니다. 집합에는 리스트처럼 고정된 순서가 없습니다.', 'A & B는 A와 B에 모두 있는 원소만 담은 교집합입니다.', 'sorted(집합)은 이름순으로 정렬된 리스트를 새로 만듭니다. 결과 순서가 필요할 때 사용하세요.'],
    conceptExample: "a = set(['Amy', 'Tom', 'Amy'])\nb = {'Amy', 'Bob'}\nsorted(a & b)  # ['Amy']",
    task: '두 명단에 모두 있는 이름을 중복 없이 찾아, 결과를 이름순으로 정렬한 리스트로 반환하세요.',
    example: "common_names(['Tom', 'Amy', 'Tom'], ['Amy', 'Bob'])  →  ['Amy']",
    starter: 'def common_names(first, second):\n    # 집합 연산 후 리스트로 정렬하세요.\n    pass\n',
    hints: ['set(first) & set(second)로 교집합을 만들 수 있습니다.', 'sorted(...)는 정렬된 새 리스트를 반환합니다.'],
    solution: `def common_names(first, second):
    return sorted(set(first) & set(second))`,
    walkthrough: ['각 명단을 집합으로 바꾸어 중복을 없앱니다.', '교집합으로 공통 이름만 남기고 sorted()로 정렬된 리스트를 반환합니다.'],
    checks: [
      ['교집합', "assert common_names(['Tom', 'Amy', 'Tom'], ['Amy', 'Bob']) == ['Amy']"],
      ['여러 이름', "assert common_names(['Zoe', 'Amy', 'Bob'], ['Bob', 'Zoe', 'Zoe']) == ['Bob', 'Zoe']"],
      ['공통 없음', "assert common_names(['A'], ['B']) == []"]
    ]
  },
  {
    id: 'duplicates', group: '응용 실습', title: '동명이인 찾기', topic: '리스트 · 집합 · 반복문', pages: '복합자료형 p.22–23', time: 12,
    concept: '같은 이름이 두 번 이상 나타나면 중복 이름입니다. 이미 본 이름과 결과를 각각 집합으로 관리해 보세요.',
    conceptDetails: ['seen은 지금까지 확인한 이름, duplicates는 두 번째부터 발견된 이름을 저장합니다.', '빈 집합은 {}가 아니라 set()으로 만듭니다. {}는 빈 딕셔너리입니다.', '집합에 같은 이름을 여러 번 add해도 하나만 남아 결과에 중복이 생기지 않습니다.'],
    conceptExample: "seen = set()\nseen.add('Tom')\n'Tom' in seen  # True",
    task: '이름 리스트에서 두 번 이상 등장하는 이름을 집합으로 반환하세요. 등장 순서는 중요하지 않습니다.',
    example: "find_same_name(['Tom', 'Jerry', 'Tom'])  →  {'Tom'}",
    starter: 'def find_same_name(names):\n    # 두 번 이상 본 이름을 모으세요.\n    pass\n',
    hints: ['seen과 duplicates라는 빈 집합 두 개로 시작해 보세요.', '이름이 seen에 이미 있으면 duplicates에 추가하세요.'],
    solution: `def find_same_name(names):
    seen = set()
    duplicates = set()
    for name in names:
        if name in seen:
            duplicates.add(name)
        else:
            seen.add(name)
    return duplicates`,
    walkthrough: ['첫 등장한 이름은 seen에 기록합니다.', '이미 seen에 있는 이름이 다시 나오면 duplicates에 넣습니다.', '집합을 반환하므로 세 번 이상 나온 이름도 결과에는 한 번만 들어갑니다.'],
    checks: [
      ['중복 하나', "assert find_same_name(['Tom', 'Jerry', 'Tom']) == {'Tom'}"],
      ['중복 여러 개', "assert find_same_name(['A', 'B', 'A', 'C', 'B', 'A']) == {'A', 'B'}"],
      ['중복 없음', "assert find_same_name(['A', 'B', 'C']) == set()"]
    ]
  },
  {
    id: 'pairs', group: '응용 실습', title: '가능한 짝 모두 만들기', topic: '중첩 반복문 · 조합', pages: '복합자료형 p.24', time: 12,
    concept: '서로 다른 두 사람을 한 번씩만 짝지으려면 두 번째 위치를 첫 번째 위치의 다음부터 시작하면 됩니다.',
    conceptDetails: ['바깥 반복문의 i가 첫 번째 사람을 고릅니다.', '안쪽 반복문의 j를 i + 1부터 시작하면 자기 자신과 짝짓지 않고, 거꾸로 된 같은 짝도 만들지 않습니다.', '사람이 n명이면 짝은 n × (n - 1) ÷ 2개입니다. 세 명이면 세 짝입니다.'],
    conceptExample: "names = ['A', 'B', 'C']\n# i=0: (A, B), (A, C)\n# i=1: (B, C)",
    task: '이름 리스트에서 가능한 두 사람의 짝을 입력 순서대로 튜플의 리스트로 반환하세요. 같은 짝을 거꾸로 다시 넣지 마세요.',
    example: "make_pairs(['Tom', 'Jerry', 'Mike'])  →  [('Tom', 'Jerry'), ('Tom', 'Mike'), ('Jerry', 'Mike')]",
    starter: 'def make_pairs(names):\n    # i와 i+1부터 시작하는 j를 사용하세요.\n    pass\n',
    hints: ['for i in range(len(names)) 안에 두 번째 반복문을 넣어 보세요.', '두 번째 반복문의 시작은 i + 1입니다.'],
    solution: `def make_pairs(names):
    pairs = []
    for i in range(len(names)):
        for j in range(i + 1, len(names)):
            pairs.append((names[i], names[j]))
    return pairs`,
    walkthrough: ['i를 0번부터 차례로 선택합니다.', 'j는 i 다음 위치만 살펴보므로 같은 두 사람의 짝이 한 번만 생성됩니다.', '각 짝을 튜플로 만들어 리스트에 입력 순서대로 추가합니다.'],
    checks: [
      ['세 사람', "assert make_pairs(['Tom', 'Jerry', 'Mike']) == [('Tom', 'Jerry'), ('Tom', 'Mike'), ('Jerry', 'Mike')]"],
      ['두 사람', "assert make_pairs(['A', 'B']) == [('A', 'B')]"],
      ['한 사람', "assert make_pairs(['A']) == []"]
    ]
  },
  {
    id: 'palindrome', group: '자료구조', title: '스택과 큐로 회문 판별', topic: '스택 · 큐 · 회문', pages: '자료구조 p.3–4', time: 15,
    concept: '큐는 먼저 넣은 값을 먼저 꺼내고, 스택은 나중에 넣은 값을 먼저 꺼냅니다. 둘의 꺼낸 순서를 비교하면 회문을 판별할 수 있습니다.',
    conceptDetails: ['큐의 FIFO(먼저 들어온 것부터 꺼냄)는 리스트의 pop(0), 스택의 LIFO(나중에 들어온 것부터 꺼냄)는 pop()으로 흉내 낼 수 있습니다.', '대소문자와 문장부호를 무시하려면 문자만 골라 lower()로 통일합니다.', '앞에서 꺼낸 문자와 뒤에서 꺼낸 문자가 매번 같으면 회문입니다.'],
    conceptExample: "text = 'Wow!'\n# 문자만 남기면 w, o, w\n# 앞에서 꺼내도 뒤에서 꺼내도 w, o, w",
    task: '영문자의 대소문자와 공백·문장부호를 무시하고 회문인지 반환하세요. 각 알파벳을 리스트인 queue와 stack에 넣고, pop(0)과 pop()으로 비교하세요.',
    example: "palindrome('Madam, I’m Adam')  →  True",
    starter: 'def palindrome(text):\n    queue = []\n    stack = []\n    # 알파벳만 소문자로 넣고 양쪽에서 꺼내 비교하세요.\n    pass\n',
    hints: ['문자별로 isalpha()를 확인하고 lower()로 통일하세요.', 'while queue: 안에서 queue.pop(0)과 stack.pop()을 비교하세요.'],
    solution: `def palindrome(text):
    queue = []
    stack = []
    for char in text:
        if char.isalpha():
            letter = char.lower()
            queue.append(letter)
            stack.append(letter)
    while queue:
        if queue.pop(0) != stack.pop():
            return False
    return True`,
    walkthrough: ['문자만 소문자로 바꾸어 큐와 스택에 같은 순서로 넣습니다.', '큐는 앞, 스택은 뒤에서 꺼내 비교합니다.', '한 번이라도 다르면 False, 끝까지 같으면 True입니다.'],
    checks: [
      ['기본 회문', "assert palindrome('level') is True"],
      ['문장부호 무시', "assert palindrome('Madam, I’m Adam') is True"],
      ['회문 아님', "assert palindrome('Python') is False"]
    ]
  },
  {
    id: 'insertion', group: '자료구조', title: '삽입 정렬 직접 구현', topic: '삽입 정렬 · 제자리 수정', pages: '자료구조 p.6–8', time: 15,
    concept: '삽입 정렬은 현재 값을 왼쪽의 정렬된 부분에 알맞은 위치로 밀어 넣습니다. 이미 정렬된 구간을 한 칸씩 넓혀 갑니다.',
    conceptDetails: ['0번 원소 하나는 이미 정렬된 구간으로 보고, 1번 원소부터 key로 선택합니다.', 'key보다 큰 왼쪽 값들을 오른쪽으로 한 칸씩 밀어 빈자리를 만듭니다.', '마지막 빈자리에 key를 넣습니다. 전체 반복 횟수는 입력 크기에 따라 최대 제곱에 비례합니다.'],
    conceptExample: 'a = [4, 1, 3]\n# key=1을 4 앞에 삽입 → [1, 4, 3]\n# key=3을 4 앞에 삽입 → [1, 3, 4]',
    task: '리스트 a를 오름차순으로 직접 정렬하는 ins_sort(a)를 구현하세요. 내장 sort()와 sorted()는 사용하지 마세요. 반환값은 없어도 됩니다.',
    example: 'a = [4, 1, 3, 2]; ins_sort(a)  →  a == [1, 2, 3, 4]',
    starter: 'def ins_sort(a):\n    # i번째 값을 key에 저장한 뒤 왼쪽 값들을 밀어 주세요.\n    pass\n',
    hints: ['i는 1부터 시작하고, j는 i - 1부터 왼쪽으로 이동합니다.', 'a[j] > key인 동안 a[j + 1] = a[j]로 밀고 마지막에 key를 넣으세요.'],
    solution: `def ins_sort(a):
    for i in range(1, len(a)):
        key = a[i]
        j = i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key`,
    walkthrough: ['i 왼쪽 구간은 이미 정렬되어 있다고 가정합니다.', 'key보다 큰 값들을 한 칸씩 오른쪽으로 옮기며 삽입 위치를 찾습니다.', 'j + 1에 key를 넣고 다음 i로 넘어갑니다. 입력 리스트 a가 직접 바뀝니다.'],
    checks: [
      ['기본 정렬', 'a = [4, 1, 3, 2]; ins_sort(a); assert a == [1, 2, 3, 4]'],
      ['중복과 음수', 'a = [3, -1, 3, 0]; ins_sort(a); assert a == [-1, 0, 3, 3]'],
      ['빈 리스트', 'a = []; ins_sort(a); assert a == []']
    ]
  },
  {
    id: 'selection', group: '자료구조', title: '선택 정렬 직접 구현', topic: '선택 정렬 · 최솟값 위치', pages: '자료구조 p.9–10', time: 15,
    concept: '선택 정렬은 남은 구간에서 가장 작은 값의 위치를 찾아 앞자리와 교환합니다.',
    conceptDetails: ['i 앞쪽은 정렬이 끝난 구간, i부터 끝까지는 아직 정렬하지 않은 구간입니다.', '남은 구간을 모두 살펴 가장 작은 값의 인덱스 min_idx를 찾습니다.', 'a[i]와 a[min_idx]를 교환하면 정렬된 구간이 한 칸 커집니다.'],
    conceptExample: 'a = [3, 1, 2]\n# 최솟값 1과 첫 값 3 교환 → [1, 3, 2]\n# 남은 구간에서 2 선택 → [1, 2, 3]',
    task: '리스트 a를 오름차순으로 직접 정렬하는 sel_sort(a)를 구현하세요. 내장 sort()와 sorted()는 사용하지 마세요.',
    example: 'a = [2, 4, 5, 1, 3]; sel_sort(a)  →  a == [1, 2, 3, 4, 5]',
    starter: 'def sel_sort(a):\n    # i번째 위치에 남은 값 중 최솟값을 놓으세요.\n    pass\n',
    hints: ['각 i에 대해 min_idx = i로 시작하세요.', 'i 뒤쪽을 돌며 더 작은 값의 위치를 저장한 뒤 두 값을 교환하세요.'],
    solution: `def sel_sort(a):
    for i in range(len(a) - 1):
        min_idx = i
        for j in range(i + 1, len(a)):
            if a[j] < a[min_idx]:
                min_idx = j
        a[i], a[min_idx] = a[min_idx], a[i]`,
    walkthrough: ['각 i에서 남은 원소 중 최솟값의 위치를 찾습니다.', '그 값을 i번째 값과 교환합니다.', '반복이 끝나면 리스트 a 자체가 오름차순으로 바뀝니다.'],
    checks: [
      ['기본 정렬', 'a = [2, 4, 5, 1, 3]; sel_sort(a); assert a == [1, 2, 3, 4, 5]'],
      ['중복 값', 'a = [5, 1, 5, 2]; sel_sort(a); assert a == [1, 2, 5, 5]'],
      ['원소 하나', 'a = [8]; sel_sort(a); assert a == [8]']
    ]
  },
  {
    id: 'linear', group: '자료구조', title: '순차 탐색 구현', topic: '순차 탐색 · 인덱스', pages: '자료구조 p.13–14', time: 10,
    concept: '순차 탐색은 앞에서부터 하나씩 비교합니다. 값이 여러 번 나오면 가장 처음 발견한 위치를 반환합니다.',
    conceptDetails: ['range(len(a))로 각 인덱스 i를 순서대로 방문합니다.', 'a[i]가 찾는 값 x와 같으면 즉시 i를 반환합니다. 따라서 중복 값이 있어도 첫 위치가 나옵니다.', '끝까지 찾지 못했다면 반복문 밖에서 -1을 반환합니다. 최악에는 모든 원소를 확인합니다.'],
    conceptExample: 'a = [17, 92, 18]\n# 18 탐색: 17 비교 → 92 비교 → 18 발견\n# 결과 인덱스는 2',
    task: '리스트 a에서 x가 처음 나오는 인덱스를 반환하세요. 값이 없으면 -1을 반환합니다. index()는 사용하지 마세요.',
    example: 'search_list([17, 92, 18, 33], 18)  →  2',
    starter: 'def search_list(a, x):\n    # 처음부터 차례로 비교하세요.\n    pass\n',
    hints: ['for i in range(len(a))로 인덱스를 순회하세요.', '반복문이 끝날 때까지 못 찾았으면 -1을 반환하세요.'],
    solution: `def search_list(a, x):
    for i in range(len(a)):
        if a[i] == x:
            return i
    return -1`,
    walkthrough: ['앞에서부터 각 값을 x와 비교합니다.', '같은 값을 처음 만난 위치에서 바로 반환합니다.', '반복이 끝났다면 없다는 뜻이므로 -1을 반환합니다.'],
    checks: [
      ['값 찾기', 'assert search_list([17, 92, 18, 33], 18) == 2'],
      ['첫 위치 반환', 'assert search_list([7, 3, 7], 7) == 0'],
      ['없는 값', 'assert search_list([], 5) == -1 and search_list([1, 2], 5) == -1']
    ]
  },
  {
    id: 'binary', group: '자료구조', title: '이진 탐색 구현', topic: '이진 탐색 · 탐색 범위', pages: '자료구조 p.15–16', time: 15,
    concept: '이진 탐색은 정렬된 리스트의 가운데 값을 비교해 탐색 범위를 절반씩 줄입니다. 입력이 정렬되어 있어야 합니다.',
    conceptDetails: ['start와 end는 아직 살펴볼 범위의 양 끝 인덱스입니다.', 'mid의 값이 x보다 작으면 오른쪽 절반, 크면 왼쪽 절반만 남깁니다.', '범위가 없어질 때까지 못 찾았다면 -1을 반환합니다. 정렬된 입력에서 탐색 범위가 매번 절반으로 줄어듭니다.'],
    conceptExample: 'a = [2, 4, 6, 8, 10]\n# 8 탐색: 가운데 6보다 큼 → 오른쪽 [8, 10]\n# 가운데 8 발견 → 인덱스 3',
    task: '오름차순으로 정렬된 리스트 a에서 x의 인덱스를 반환하세요. 없으면 -1을 반환합니다. index()와 in은 사용하지 마세요.',
    example: 'binary_search([2, 4, 6, 8, 10], 8)  →  3',
    starter: 'def binary_search(a, x):\n    start = 0\n    end = len(a) - 1\n    # 중간 위치를 비교하며 범위를 줄이세요.\n    pass\n',
    hints: ['while start <= end: 에서 mid = (start + end) // 2를 계산하세요.', 'x가 더 크면 start = mid + 1, 작으면 end = mid - 1입니다.'],
    solution: `def binary_search(a, x):
    start = 0
    end = len(a) - 1
    while start <= end:
        mid = (start + end) // 2
        if a[mid] == x:
            return mid
        if a[mid] < x:
            start = mid + 1
        else:
            end = mid - 1
    return -1`,
    walkthrough: ['시작과 끝 인덱스로 탐색 범위를 잡습니다.', '가운데 값이 작으면 왼쪽 절반을 버리고, 크면 오른쪽 절반을 버립니다.', '같은 값을 찾으면 인덱스를, 범위가 끝나면 -1을 반환합니다.'],
    checks: [
      ['오른쪽 값', 'assert binary_search([2, 4, 6, 8, 10], 8) == 3'],
      ['처음과 끝', 'assert binary_search([2, 4, 6, 8, 10], 2) == 0 and binary_search([2, 4, 6, 8, 10], 10) == 4'],
      ['없는 값', 'assert binary_search([2, 4, 6, 8], 5) == -1 and binary_search([], 1) == -1']
    ]
  }
];
