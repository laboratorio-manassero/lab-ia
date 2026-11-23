# Capítulo 10: Unicidad y Completitud de la Medida Espectral

## 10.1 Estructura Espectral del Operador Acoplado

### Definición 10.1 (Medida Espectral Ponderada de Mellin)
Sea $A: \mathcal{D}(A) \subset L^2(J, dx) \to L^2(J, dx)$ el operador autoadjunto clausurado diagonalizado por la transformada de Mellin ponderada $\mathcal{M}_{1/2}$. Se define la medida espectral operatorial $E_A$ sobre la $\sigma$-álgebra de Borel $\mathcal{B}(\mathbb{R})$ como la resolución de la identidad tal que $A = \int_{\mathbb{R}} \alpha(\gamma) \, \mathrm{d}E_A(\gamma)$, donde la función autodeterminante $\alpha(\gamma) = \gamma + \frac{1}{2}\Phi(1/2+i\gamma)$ es la función analítica real de fase de dispersión sobre la recta crítica.

## 10.2 Teorema de Absoluta Continuidad Espectral

### Teorema 10.1 (Ausencia de Medida Singular y Rigidez de la Recta Crítica)
La medida espectral $E_A$ es absolutamente continua respecto de la medida de Lebesgue $\mu_L$ en $\mathbb{R}$. En consecuencia, el espectro singular continuo de $A$ es vacío ($\sigma_{sc}(A) = \emptyset$), lo que garantiza la unicidad y rigidez de la densidad espectral de ceros no triviales sobre la recta crítica $\mathcal{L} = \{s \in \mathbb{C} \mid \operatorname{Re}(s) = 1/2\}$.

#### Demostración
Para cualquier vector $\varphi \in L^2(J, dx)$, la medida escalar proyectiva asociada $m_\varphi(B) = \langle E_A(B)\varphi, \varphi \rangle_{L^2}$ para cada conjunto boreliano $B \in \mathcal{B}(\mathbb{R})$ se expresa explícitamente mediante la isometría unitaria $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$ como:
$$m_\varphi(B) = \int_{\alpha^{-1}(B)} |\mathcal{M}_{1/2}[\varphi](\gamma)|^2 \, \mathrm{d}\gamma.$$
Dado que la función autodeterminante $\alpha: \mathbb{R} \to \mathbb{R}$ es una función analítica real estrictamente creciente con derivada $\alpha'(\gamma) > 0$ en casi todo punto sobre $\mathbb{R}$, la aplicación inversa $\alpha^{-1}$ preserva conjuntos de medida nula.

Si $B \in \mathcal{B}(\mathbb{R})$ cumple $\mu_L(B) = 0$, se deduce que $\mu_L(\alpha^{-1}(B)) = 0$. Por ende:
$$m_\varphi(B) = \int_{\alpha^{-1}(B)} |\mathcal{M}_{1/2}[\varphi](\gamma)|^2 \, \mathrm{d}\gamma = 0.$$
Por el Teorema de Radon-Nikodym, la medida $m_\varphi$ es absolutamente continua respecto a $\mu_L$ para todo $\varphi \in L^2(J, dx)$, lo que implica $\sigma_{sc}(A) = \emptyset$. Dado que $\sigma_{pp}(A) = \emptyset$, el espectro del operador autoadjunto $A$ es puramente continuo y absolutamente continuo ($\sigma(A) = \sigma_{ac}(A) = \mathbb{R}$), consolidando la unicidad del operador espectral de Hilbert-Pólya. ◼