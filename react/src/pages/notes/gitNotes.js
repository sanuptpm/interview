// Short notes for Git. Shown by pages/ShortNotes.jsx; the format is explained in components/Note.jsx.
// The sub-topics are the same as on the interview page (checked by scripts/topics/notes_check.mjs).
export const sections = [
  {
    topic: 'Git basics',
    notes: [
      {
        title: 'Git or GitHub?',
        trick: 'Git = the camera. GitHub = the album on the internet.',
        a: 'Git is the version control tool on your computer. GitHub is a website for Git repositories.\nGit is distributed: every developer has the full history.',
      },
      {
        title: 'Set up Git',
        trick: 'System, global, local: country, city, house. The rule of the house wins.',
        table: 'Level | For\n--system | All users of the computer\n--global | You, in all projects\n--local | Only this project; it wins',
        lang: 'bash',
        code: `git init                                     # new repository here
git clone <url>                              # copy an existing one
git config --global user.name "Anu"
git config --global user.email "anu@example.com"
git config --global alias.st status          # then: git st
git config --list --show-origin`,
        a: 'A repository is the project folder with a hidden .git folder. This folder has the whole history.\nHEAD is a pointer to the commit where you are now.',
      },
    ],
  },
  {
    topic: 'Staging & committing',
    notes: [
      {
        title: 'The three places',
        trick: 'Shopping: working directory = the shop, staging = the basket, commit = pay, push = send it home.',
        table: 'Place | What is there | Command to go on\nWorking directory | Your changed files | git add\nStaging area | What goes in the next commit | git commit\nLocal repository | Saved commits | git push\nRemote | GitHub | git pull brings it back',
        a: 'git status shows where your changes are.',
      },
      {
        title: 'Daily commands',
        trick: '"Add, Commit, Push" = put in the box, close the box, send the box. Amend = open your last box again, only before sending.',
        lang: 'bash',
        code: `git clone <url>
git switch -c feature/login
git add -p              # choose parts
git commit -m "Add login form"
git push -u origin feature/login`,
        a: 'git commit --amend changes the last commit. Do not do it after you have pushed to a shared branch.\n.gitignore works only for files that are not tracked. For a tracked file: git rm --cached file.\nGood message: short, says what the commit does, such as "Fix login error".',
      },
      {
        title: 'More about commits',
        trick: '-am = add modified files, but new files must be added by hand. --cached = forget it, but keep the file.',
        table: 'Need | Command\nAdd and commit tracked files | git commit -am "text"; new files are not included\nRename or move | git mv old new\nDelete a file | git rm file\nStop tracking, keep the file | git rm --cached file, then add it to .gitignore\nAdd a file to the last commit | git add file, git commit --amend --no-edit',
        a: 'Conventional Commits: type(scope): text. Examples: feat: add login, fix: wrong total, docs, refactor, test, chore.\n.gitignore: *.log, node_modules/, and !keep.log to allow one file.',
      },
    ],
  },
  {
    topic: 'History & inspection',
    notes: [
      {
        title: 'Look at the history',
        trick: 'log = diary. blame = who wrote this line? bisect = cut in half until you find the bad day. show = open one page.',
        table: 'Need | Command\nShort history | git log --oneline --graph\nChanges not staged | git diff\nChanges that are staged | git diff --staged\nOne commit | git show <id>\nWho changed a line | git blame file\nWhich commit broke it | git bisect\nFind text in old commits | git log -S "text"',
      },
      {
        title: 'Compare and search',
        trick: 'Two dots = what is new on the other side. Three dots = since we separated.',
        table: 'Need | Command\nCommits on a branch that main does not have | git log main..feature\nChanges since the branch started | git diff main...feature\nLast 5 commits of one person | git log -5 --author="Anu"\nCommits with a word in the message | git log --grep="login"\nSearch in the code | git grep "text"\nHistory of one file, also before a rename | git log --follow -p file\nWho changed lines 10 to 20 | git blame -L 10,20 file',
      },
    ],
  },
  {
    topic: 'Branches',
    notes: [
      {
        title: 'Branches and HEAD',
        trick: 'A branch is a sticky note on a commit. HEAD = "you are here". Detached = you stand there without a note.',
        a: 'A branch is a light pointer to a commit. HEAD shows where you are now.\nDetached HEAD: you are on a commit, not on a branch. Make a branch to keep your work.\ngit switch changes the branch. git restore brings back files. The old git checkout does both.',
      },
      {
        title: 'Branch commands',
        trick: 'switch -c = create and switch. Small -d = polite delete, big -D = delete by force.',
        lang: 'bash',
        code: `git switch -c feature        # create and go there
git switch main
git switch -                 # the branch before
git branch -a                # list, also remote branches
git branch -d feature        # delete, only if merged
git branch -D feature        # delete anyway
git push origin --delete feature
git branch -m new-name       # rename`,
      },
    ],
  },
  {
    topic: 'Remotes',
    notes: [
      {
        title: 'fetch or pull?',
        trick: 'fetch = look in the mailbox. pull = take the letters in and open them. pull = fetch + merge.',
        table: 'Command | What it does\ngit fetch | Downloads, your files do not change\ngit pull | fetch and merge (or rebase)\ngit pull --rebase | Puts your commits on top, no merge commit',
        a: 'origin is the usual name of the remote. upstream is often the original project of a fork.',
        tip: 'git push --force-with-lease is safer than --force, because it stops if someone else pushed.',
      },
      {
        title: 'Remote commands',
        trick: 'origin = my copy on the server. upstream = the source of the river, the original project.',
        lang: 'bash',
        code: `git remote -v                              # list
git remote add upstream <url>
git remote rename origin github
git remote remove upstream
git push -u origin feature                 # next time only: git push
git branch -vv                             # which remote branch belongs to mine
git fetch --prune                          # forget deleted remote branches`,
        a: 'Fork: fetch from upstream, merge upstream/main, push to origin.',
      },
    ],
  },
  {
    topic: 'Merging & rebasing',
    notes: [
      {
        title: 'Merge or rebase?',
        trick: 'Merge = two rivers meet. Rebase = replant your branch on top of the tree. Never replant a tree that others sit in.',
        table: 'Point | Merge | Rebase\nHistory | Shows the real branches | One straight line\nCommits | Adds a merge commit | Makes new commits with new ids\nUse it for | Shared branches | Your own local branch',
        a: 'Fast-forward: main has no new commits, so Git only moves the pointer.\nSquash merge makes one commit from the whole branch.',
        tip: 'Never rebase a branch that other people use.',
      },
      {
        title: 'Merge conflicts',
        trick: '<<< = mine, === = the wall, >>> = theirs (in a merge). Choose, remove the marks, add, commit.',
        a: 'It happens when two branches change the same lines.\n1. Open the file and find <<<<<<<, ======= and >>>>>>>.\n2. Keep the right code and remove the marks.\n3. Test, git add, then git commit (or git rebase --continue).\ngit merge --abort goes back. Small branches and pulling often give fewer conflicts.',
      },
      {
        title: 'Squash, diverged branches and rerere',
        trick: 'Squash = press many commits into one. rerere = "reuse recorded resolution": it remembers how you solved it.',
        lang: 'bash',
        code: `git rebase -i HEAD~3         # pick, squash, fixup, reword, drop
git merge --squash feature   # all changes as one commit
git reset --soft HEAD~3 && git commit -m "One commit"`,
        a: '"Your branch and origin/main have diverged": both sides have new commits. Use git pull --rebase, or a merge.\nThree-way merge: Git compares both branches and the commit where they started.\nrerere remembers how you solved a conflict and does it again: git config rerere.enabled true.',
      },
    ],
  },
  {
    topic: 'Undoing changes',
    notes: [
      {
        title: 'reset, revert or restore?',
        trick: 'restore = clean the file. revert = a new commit says sorry. reset = go back in time.\nsoft = still staged, mixed = still in the files, hard = gone.',
        table: 'Command | What it does | Safe on a shared branch?\ngit restore file | Drops changes in a file | Yes, local only\ngit restore --staged file | Takes it out of staging | Yes\ngit revert <id> | New commit that undoes an old one | Yes\ngit reset --soft HEAD~1 | Removes the commit, keeps changes staged | No\ngit reset HEAD~1 (--mixed) | Removes the commit, keeps the files changed | No\ngit reset --hard HEAD~1 | Removes the commit and the changes | No',
        tip: 'Already pushed: use revert. Only local: reset is fine.',
      },
      {
        title: 'Lost something?',
        trick: 'reflog = the security camera of HEAD. Reset by mistake? Look at the tape.',
        lang: 'bash',
        code: `git reflog
git switch -c rescue abc1234`,
        a: 'git reflog shows every place where HEAD was, also deleted commits.\nChanges that were never committed cannot be found with reflog.',
      },
      {
        title: 'A secret is in Git. What now?',
        trick: 'Lost your house key? Change the lock first (new secret), and clean up after.',
        a: '1. Change or cancel the secret at once. This is the most important step.\n2. Remove it from the code and use an environment variable.\n3. Clean the history with git filter-repo and tell the team.',
        tip: 'Deleting the file in a new commit is not enough. It stays in the history.',
      },
      {
        title: 'Other ways to undo',
        trick: 'clean -n = n for "not really", only shows. clean -fd = f for force, d for directories.',
        table: 'Need | Command\nFile from an old commit | git restore --source=abc123 file\nFile from another branch | git restore --source=main file\nUndo a merge that is pushed | git revert -m 1 <merge id>\nSee which new files would be deleted | git clean -n\nDelete new files and folders | git clean -fd\nGo back before the last action | git reset --hard ORIG_HEAD',
        a: 'After you change pushed commits of your own branch, use git push --force-with-lease.\ngit clean cannot be undone. Always look with -n first.',
      },
    ],
  },
  {
    topic: 'Stash, tags & cherry-pick',
    notes: [
      {
        title: 'Stash, tags and cherry-pick',
        trick: 'stash = a drawer. pop = take out and empty the drawer. apply = take a copy. cherry-pick = take one cherry, not the tree.',
        table: 'Need | Command\nPut work aside | git stash, later git stash pop\nAlso new files | git stash -u\nMark a version | git tag -a v1.0 -m "First release"\nTake one commit from another branch | git cherry-pick <id>\nClean your last 3 commits | git rebase -i HEAD~3',
        a: 'pop also deletes the stash. apply keeps it. Tags need git push --tags.',
      },
      {
        title: 'Named stash, ranges and releases',
        trick: 'Version 2.5.1 = Break . Feature . Fix. Annotated tag = a label with name and date. Light tag = only a sticker.',
        lang: 'bash',
        code: `git stash push -u -m "half login"
git stash list
git stash apply stash@{1}
git cherry-pick A^..B              # from A to B, A included
git cherry-pick -x abc123          # writes the old id in the message
git push origin v1.2.0
git describe --tags                # v1.2.0-3-gabc123
git shortlog -sn                   # commits for each person
git archive -o app.zip HEAD        # files without the history`,
        a: 'Lightweight tag: only a name. Annotated tag (-a): has author, date and message. Use it for releases.\nRelease: merge, test, tag v1.2.0, push the tag, and the pipeline builds it.\nVersions: major.minor.patch. Breaking change, new feature, fix.',
      },
    ],
  },
  {
    topic: 'Workflows & collaboration',
    notes: [
      {
        title: 'Workflows',
        trick: 'GitHub Flow = one road and short side roads. Git Flow = many lanes. Trunk = everyone stays close to the trunk.',
        table: 'Workflow | Idea\nGitHub Flow | main and short feature branches with pull requests\nGit Flow | main, develop, release and hotfix branches\nTrunk-based | Very short branches, feature flags',
        a: 'Pull request: push the branch, ask for review, tests run, then merge.\nProtect main: no direct push, review needed, tests must pass.',
      },
      {
        title: 'Bisect, hooks and good reviews',
        trick: 'bisect: good or bad, half by half. 1000 commits need only about 10 tests. Good PR = small PR.',
        lang: 'bash',
        code: `git bisect start
git bisect bad                # now is broken
git bisect good v1.0          # this was fine
# test, then say good or bad; Git halves the range each time
git bisect reset

# .git/hooks/pre-commit
npm run lint || exit 1        # stops the commit`,
        a: 'Hooks in .git are not shared. Teams use Husky or pre-commit.\nA good pull request is small, has a clear description, and passes the tests.',
      },
    ],
  },
  {
    topic: 'Internals & advanced',
    notes: [
      {
        title: 'How Git saves data',
        trick: 'Blob = a file, tree = a folder, commit = a photo of the tree with a date, tag = a name on the photo.',
        table: 'Object | What it is\nBlob | Content of a file\nTree | A folder\nCommit | A tree, author, message and parent\nTag | A name for a commit',
        a: 'Each object has a hash as its id. A commit is a snapshot of all files, not only the changes.\nHooks run scripts, such as pre-commit for lint. Submodules put one repository in another. Git LFS is for large files.',
      },
      {
        title: 'Packfiles, LFS, submodules and worktree',
        trick: 'gc = garbage collector, packs the suitcase. LFS = heavy bags travel separately. Worktree = two desks, one project.',
        table: 'Topic | Short answer\ngit gc | Packs many small objects into packfiles and removes old ones\nSubmodule | Another repository at an exact commit; clone with --recurse-submodules\nGit LFS | Large files are outside, Git keeps a small pointer: git lfs track "*.psd"\n.gitattributes | Rules for files: line endings (text=auto), diff, LFS\ngit worktree | A second folder for another branch, without stash',
        lang: 'bash',
        code: `git worktree add ../hotfix main
git cat-file -p HEAD               # look inside a commit`,
      },
    ],
  },
]
