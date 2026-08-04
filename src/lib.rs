use near_sdk::{near, AccountId, PanicOnDefault};
#[near(contract_state)]
#[derive(PanicOnDefault)]
pub struct Counter { value: u64 }
#[near]
impl Counter {
    #[init]
    pub fn new() -> Self { Self { value: 0 } }
    pub fn increment(&mut self) -> u64 { self.value += 1; self.value }
    pub fn get_num(&self) -> u64 { self.value }
}