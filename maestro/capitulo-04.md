# Capítulo 4: Operadores Perturbativos de Fredholm sobre el Espacio Dual de Mellin

## 4.1 Construcción del Operador Perturbativo
Sobre el espacio de Hilbert $\mathcal{H}_\gamma = L^2(\mathbb{R}, d\gamma)$ definido en los capítulos precedentes, extendemos la estructura del operador no acotado $H_\mathcal{M}$ mediante la adición de un potencial perturbativo no local derivado del núcleo integral de Hilbert-Schmidt.

### Definición 4.1 (Operador Perturbativo Integral de Fredholm)
Sea $K \in L^2(\mathbb{R} \times \mathbb{R}, d\gamma_1 d\gamma_2)$ un núcleo integral simétrico y estrictamente medible. Definimos el operador perturbativo $V_K: \mathcal{H}_\gamma \to \mathcal{H}_\gamma$ mediante la acción integral:
$$(V_K \psi)(\gamma) := \int_{-\infty}^\infty K(\gamma, \gamma') \psi(\gamma') \, d\gamma', \quad \forall \psi \in \mathcal{H}_\gamma.$$
Decimos que $V_K$ es autoadjunto de clase Hilbert-Schmidt si cumple $K(\gamma, \gamma') = \overline{K(\gamma', \gamma)}$ y $\|V_K\|_{\mathrm{HS}}^2 = \int_{\mathbb{R}^2} |K(\gamma, \gamma')|^2 \, d\gamma d\gamma' < \infty$.

---

## 4.2 Autoadjunticidad y Estabilidad del Espectro Perturbado
Analizamos la perturbación del operador base $H_\mathcal{M}$ en el dominio de Sobolev $\mathcal{H}^2(\mathbb{R}, d\gamma)$.

### Teorema 4.1 (Estabilidad Espectral de Kato-Rellich en el Dual)
Sea $H_\mathcal{M}$ el operador de multiplicación por $\left(\gamma^2 + \frac{1}{4}\right)$ con dominio denso $\mathcal{D}(H_\mathcal{M}) = \mathcal{H}^2(\mathbb{R}, d\gamma)$ en $\mathcal{H}_\gamma$, y sea $V_K$ un operador integral de Hilbert-Schmidt autoadjunto con núcleo $K(\gamma, \gamma')$. Entonces, el operador perturbado $H_K := H_\mathcal{M} + V_K$ definido sobre $\mathcal{D}(H_K) = \mathcal{D}(H_\mathcal{M})$ es autoadjunto, semiacotado inferiormente y posee espectro estrictamente real $\sigma(H_K) \subset \mathbb{R}$.

#### Demostración
Puesto que $V_K$ es un operador de Hilbert-Schmidt sobre $\mathcal{H}_\gamma$, es un operador lineal acotado satisface $\|V_K\| \le \|V_K\|_{\mathrm{HS}} < \infty$. Dado que $H_\mathcal{M}$ es autoadjunto sobre $\mathcal{D}(H_\mathcal{M})$ con $H_\mathcal{M} \ge \frac{1}{4} I$, la cota de perturbación cumple $\|V_K \psi\| \le b \|\psi\| + a \|H_\mathcal{M} \psi\|$ para $a = 0 < 1$ y $b = \|V_K\|_{\mathrm{HS}}$. Por el Teorema de Kato-Rellich, $H_K = H_\mathcal{M} + V_K$ es autoadjunto en el dominio denso $\mathcal{D}(H_\mathcal{M})$ y espectralmente cerrado. Dado que $V_K$ es autoadjunto, para toda autofunción $\psi \in \mathcal{D}(H_K) \setminus \{0\}$ con autovalor $\lambda \in \sigma_p(H_K)$, se satisface $\lambda \|\psi\|^2 = \langle H_K \psi, \psi \rangle = \langle \psi, H_K \psi \rangle = \bar{\lambda} \|\psi\|^2$, lo cual impone $\operatorname{Im}(\lambda) = 0$. Adicionalmente, se verifica la cota inferior $H_K \ge \left(\frac{1}{4} - \|V_K\|\right) I$, garantizando que todo el espectro de $H_K$ es puramente real. Esto concluye la demostración. ◼