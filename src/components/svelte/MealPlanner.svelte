<script>
  let days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
</script>

<div class="meal-grid">
  {#each days as day}
    <div class="meal-day">
      <h3>{day}</h3>
      <p>Plan your meals here</p>
    </div>
  {/each}
</div>

<style>
  .meal-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    gap: 16px;
  }

  .meal-day {
    padding: 16px;
    background: var(--card);
    border-radius: 8px;
  }
</style>
